package payment

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"merantalk/backend/config"
	"merantalk/backend/internal/app/user"
	"merantalk/backend/internal/shared/apperror"

	"github.com/gin-gonic/gin"
)

type mockPaymentRepo struct {
	txs        map[string]*Transaction
	proGranted map[string]int
}

func newMockPaymentRepo() *mockPaymentRepo {
	return &mockPaymentRepo{
		txs:        map[string]*Transaction{},
		proGranted: map[string]int{},
	}
}

func (m *mockPaymentRepo) FindReusablePendingOrder(_ context.Context, userID, planCode string, since time.Time) (*Transaction, error) {
	for _, t := range m.txs {
		if t.UserID == userID && t.PlanCode == planCode && t.Status == "pending" && t.SnapToken != nil && *t.SnapToken != "" && !t.CreatedAt.Before(since) {
			return t, nil
		}
	}
	return nil, nil
}

func (m *mockPaymentRepo) CountRecentPendingOrders(_ context.Context, userID string, since time.Time) (int, error) {
	c := 0
	for _, t := range m.txs {
		if t.UserID == userID && t.Status == "pending" && !t.CreatedAt.Before(since) {
			c++
		}
	}
	return c, nil
}

func (m *mockPaymentRepo) CreatePendingOrder(_ context.Context, tx *Transaction) error {
	tx.ID = "tx-" + tx.OrderID
	tx.CreatedAt = time.Now().UTC()
	tx.UpdatedAt = tx.CreatedAt
	m.txs[tx.OrderID] = tx
	return nil
}

func (m *mockPaymentRepo) GetByOrderIDForUser(_ context.Context, orderID, userID string) (*Transaction, error) {
	t, ok := m.txs[orderID]
	if !ok || t.UserID != userID {
		return nil, ErrPaymentNotFound
	}
	return t, nil
}

func (m *mockPaymentRepo) ListByUser(_ context.Context, userID string, limit int) ([]Transaction, error) {
	var out []Transaction
	for _, t := range m.txs {
		if t.UserID == userID {
			out = append(out, *t)
		}
	}
	if len(out) > limit {
		out = out[:limit]
	}
	return out, nil
}

func (m *mockPaymentRepo) ApplyWebhookTx(_ context.Context, orderID, targetStatus string, parsedAmountIDR int, paymentType, midtransTxID, midtransStatus string, _ json.RawMessage) (string, bool, bool, error) {
	t, ok := m.txs[orderID]
	if !ok {
		return "", false, false, nil
	}
	if parsedAmountIDR != t.AmountIDR {
		return "", false, true, ErrInvalidWebhookPayload
	}
	if t.Status == "refunded" || t.Status == "cancelled" || t.Status == "expired" || t.Status == "failed" {
		return t.UserID, false, true, nil
	}
	if t.Status == "paid" {
		if targetStatus != "refunded" {
			return t.UserID, false, true, nil
		}
		t.Status = "refunded"
		m.proGranted[t.UserID] -= t.DurationDays
		if m.proGranted[t.UserID] < 0 {
			m.proGranted[t.UserID] = 0
		}
		return t.UserID, true, true, nil
	}
	t.Status = targetStatus
	t.PaymentType = &paymentType
	t.MidtransTransactionID = &midtransTxID
	t.MidtransTransactionStatus = &midtransStatus
	if targetStatus == "paid" {
		now := time.Now().UTC()
		t.PaidAt = &now
		m.proGranted[t.UserID] += t.DurationDays
		return t.UserID, true, true, nil
	}
	return t.UserID, false, true, nil
}

type mockSnapClient struct {
	calls int
}

func (m *mockSnapClient) CreateTransaction(_ context.Context, req SnapCreateRequest) (*SnapCreateResponse, error) {
	m.calls++
	return &SnapCreateResponse{
		Token:       "snap-tok-" + req.OrderID,
		RedirectURL: "https://app.sandbox.midtrans.com/snap/v2/vtweb/" + req.OrderID,
	}, nil
}

type mockCacheInvalidator struct {
	invalidated []string
}

func (m *mockCacheInvalidator) InvalidateCurriculum(_ context.Context, userID string) error {
	m.invalidated = append(m.invalidated, userID)
	return nil
}

func TestPaymentUsecase_CheckoutAndWebhookSecurity(t *testing.T) {
	serverKey := "SB-Mid-server-test-secret"
	clientKey := "SB-Mid-client-test-key"
	repo := newMockPaymentRepo()
	snap := &mockSnapClient{}
	cache := &mockCacheInvalidator{}
	userRepo := user.NewMockRepository()

	// 1. Missing server key -> 503 PAYMENT_UNAVAILABLE
	ucDisabled := NewUsecase(repo, userRepo, snap, cache, config.MidtransConfig{})
	if _, err := ucDisabled.CreateCheckout(context.Background(), "user-1", &CheckoutRequest{PlanCode: "monthly"}); !errors.Is(err, apperror.ErrServiceUnavailable) {
		t.Fatalf("expected 503 ErrServiceUnavailable when key missing, got %v", err)
	}

	uc := NewUsecase(repo, userRepo, snap, cache, config.MidtransConfig{
		ServerKey:    serverKey,
		ClientKey:    clientKey,
		IsProduction: false,
	})

	// 2. Invalid plan code -> 400 INVALID_PLAN_CODE
	if _, err := uc.CreateCheckout(context.Background(), "user-1", &CheckoutRequest{PlanCode: "enterprise"}); !errors.Is(err, ErrInvalidPlanCode) {
		t.Fatalf("expected ErrInvalidPlanCode, got %v", err)
	}

	// 3. Valid checkout + idempotent reuse on double-click
	res1, err := uc.CreateCheckout(context.Background(), "user-1", &CheckoutRequest{PlanCode: "monthly"})
	if err != nil {
		t.Fatalf("expected checkout success, got %v", err)
	}
	if res1.AmountIDR != 49000 || res1.SnapToken == "" || res1.ClientKey != clientKey {
		t.Fatalf("unexpected checkout response: %+v", res1)
	}
	res2, err := uc.CreateCheckout(context.Background(), "user-1", &CheckoutRequest{PlanCode: "monthly"})
	if err != nil || res2.OrderID != res1.OrderID || snap.calls != 1 {
		t.Fatalf("expected idempotent reuse of pending order, calls=%d err=%v", snap.calls, err)
	}

	// 4. Invalid webhook signature -> 401 INVALID_WEBHOOK_SIGNATURE
	badWebhook := &MidtransWebhookRequest{
		OrderID:           res1.OrderID,
		StatusCode:        "200",
		GrossAmount:       "49000.00",
		SignatureKey:      "deadbeef",
		TransactionStatus: "settlement",
		Currency:          "IDR",
	}
	if err := uc.HandleMidtransWebhook(context.Background(), badWebhook, nil); !errors.Is(err, ErrInvalidWebhookSignature) {
		t.Fatalf("expected ErrInvalidWebhookSignature, got %v", err)
	}

	// 5. Gross amount tamper -> 400 INVALID_WEBHOOK_PAYLOAD
	tamperedSig := ComputeMidtransSignature(res1.OrderID, "200", "1000.00", serverKey)
	tampered := &MidtransWebhookRequest{
		OrderID:           res1.OrderID,
		StatusCode:        "200",
		GrossAmount:       "1000.00",
		SignatureKey:      tamperedSig,
		TransactionStatus: "settlement",
		Currency:          "IDR",
	}
	if err := uc.HandleMidtransWebhook(context.Background(), tampered, nil); !errors.Is(err, ErrInvalidWebhookPayload) {
		t.Fatalf("expected tampered gross_amount rejected, got %v", err)
	}

	// 6. Midtrans Dashboard "payment_notif_test_" -> 200 OK
	testOrderID := "payment_notif_test_12345"
	testSig := ComputeMidtransSignature(testOrderID, "200", "49000.00", serverKey)
	if err := uc.HandleMidtransWebhook(context.Background(), &MidtransWebhookRequest{
		OrderID:           testOrderID,
		StatusCode:        "200",
		GrossAmount:       "49000.00",
		SignatureKey:      testSig,
		TransactionStatus: "settlement",
		Currency:          "IDR",
	}, nil); err != nil {
		t.Fatalf("expected payment_notif_test_ to succeed, got %v", err)
	}

	// 7. Valid settlement webhook grants Pro + invalidates curriculum cache
	validSig := ComputeMidtransSignature(res1.OrderID, "200", "49000.00", serverKey)
	validWebhook := &MidtransWebhookRequest{
		OrderID:           res1.OrderID,
		StatusCode:        "200",
		GrossAmount:       "49000.00",
		SignatureKey:      validSig,
		TransactionStatus: "settlement",
		PaymentType:       "qris",
		TransactionID:     "mid-tx-1",
		Currency:          "IDR",
	}
	if err := uc.HandleMidtransWebhook(context.Background(), validWebhook, []byte(`{"order_id":"ok"}`)); err != nil {
		t.Fatalf("expected valid settlement webhook to succeed, got %v", err)
	}
	if repo.proGranted["user-1"] != 30 || len(cache.invalidated) != 1 {
		t.Fatalf("expected 30 days Pro granted & 1 cache invalidation, got days=%d inv=%d", repo.proGranted["user-1"], len(cache.invalidated))
	}

	// 8. Replay & out-of-order downgrade protection (paid must NOT downgrade or double-grant)
	if err := uc.HandleMidtransWebhook(context.Background(), validWebhook, nil); err != nil {
		t.Fatalf("expected idempotent replay to return nil, got %v", err)
	}
	if repo.proGranted["user-1"] != 30 {
		t.Fatalf("expected no double grant on replay, got %d", repo.proGranted["user-1"])
	}
	lateExpireSig := ComputeMidtransSignature(res1.OrderID, "407", "49000.00", serverKey)
	if err := uc.HandleMidtransWebhook(context.Background(), &MidtransWebhookRequest{
		OrderID:           res1.OrderID,
		StatusCode:        "407",
		GrossAmount:       "49000.00",
		SignatureKey:      lateExpireSig,
		TransactionStatus: "expire",
		Currency:          "IDR",
	}, nil); err != nil {
		t.Fatalf("expected late expire webhook to be idempotent no-op, got %v", err)
	}
	if repo.txs[res1.OrderID].Status != "paid" {
		t.Fatalf("expected status to remain paid, got %s", repo.txs[res1.OrderID].Status)
	}

	// 9. Refund revokes Pro + invalidates curriculum cache, and replay of old settlement cannot re-grant Pro
	refundSig := ComputeMidtransSignature(res1.OrderID, "200", "49000.00", serverKey)
	if err := uc.HandleMidtransWebhook(context.Background(), &MidtransWebhookRequest{
		OrderID:           res1.OrderID,
		StatusCode:        "200",
		GrossAmount:       "49000.00",
		SignatureKey:      refundSig,
		TransactionStatus: "refund",
		Currency:          "IDR",
	}, nil); err != nil {
		t.Fatalf("expected refund webhook to succeed, got %v", err)
	}
	if repo.txs[res1.OrderID].Status != "refunded" || repo.proGranted["user-1"] != 0 || len(cache.invalidated) != 2 {
		t.Fatalf("expected refunded status, 0 Pro days, and 2 cache invalidations; got status=%s days=%d inv=%d",
			repo.txs[res1.OrderID].Status, repo.proGranted["user-1"], len(cache.invalidated))
	}
	if err := uc.HandleMidtransWebhook(context.Background(), validWebhook, nil); err != nil {
		t.Fatalf("expected replayed settlement after refund to be ignored safely, got %v", err)
	}
	if repo.txs[res1.OrderID].Status != "refunded" || repo.proGranted["user-1"] != 0 {
		t.Fatalf("expected refunded terminal lock to block Pro re-grant, got status=%s days=%d",
			repo.txs[res1.OrderID].Status, repo.proGranted["user-1"])
	}
}

func TestPaymentHandler_CrossUserIDOR_Returns404Not403(t *testing.T) {
	gin.SetMode(gin.TestMode)
	repo := newMockPaymentRepo()
	snap := &mockSnapClient{}
	uc := NewUsecase(repo, user.NewMockRepository(), snap, nil, config.MidtransConfig{
		ServerKey: "SB-Mid-server-test-secret",
		ClientKey: "SB-Mid-client-test-key",
	})
	res, err := uc.CreateCheckout(context.Background(), "user-a", &CheckoutRequest{PlanCode: "annual"})
	if err != nil {
		t.Fatalf("checkout failed: %v", err)
	}

	h := NewHandler(uc)
	r := gin.New()
	v1 := r.Group("/api/v1")
	h.RegisterRoutes(v1, func(c *gin.Context) {
		c.Set("userID", "user-b") // Authenticated as User B!
		c.Next()
	})

	req := httptest.NewRequest(http.MethodGet, "/api/v1/payments/transactions/"+res.OrderID, nil)
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	if w.Code != http.StatusNotFound {
		t.Fatalf("expected 404 Not Found for cross-user IDOR, got %d: %s", w.Code, w.Body.String())
	}

	// Also verify webhook endpoint is public (no JWT required) and rejects bad signature with 401
	body := bytes.NewBufferString(`{"order_id":"x","status_code":"200","gross_amount":"49000.00","signature_key":"bad","transaction_status":"settlement"}`)
	reqWh := httptest.NewRequest(http.MethodPost, "/api/v1/payments/midtrans/webhook", body)
	wWh := httptest.NewRecorder()
	r.ServeHTTP(wWh, reqWh)
	if wWh.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 on invalid webhook signature, got %d", wWh.Code)
	}
}

func TestPaymentUsecase_WebhookUsesDedicatedSignatureKey(t *testing.T) {
	serverKey := "Mid-server-dedicated-snap-key"
	signatureKey := "SB-Mid-signature-secret-key"
	repo := newMockPaymentRepo()
	snap := &mockSnapClient{}
	cache := &mockCacheInvalidator{}
	userRepo := user.NewMockRepository()

	uc := NewUsecase(repo, userRepo, snap, cache, config.MidtransConfig{
		ServerKey:    serverKey,
		SignatureKey: signatureKey,
		ClientKey:    "Mid-client-test-key",
		IsProduction: false,
	})

	res, err := uc.CreateCheckout(context.Background(), "user-sig", &CheckoutRequest{PlanCode: "monthly"})
	if err != nil {
		t.Fatalf("checkout failed: %v", err)
	}

	// Webhook signed with ServerKey must be rejected when SignatureKey is configured
	wrongSig := ComputeMidtransSignature(res.OrderID, "200", "49000.00", serverKey)
	if err := uc.HandleMidtransWebhook(context.Background(), &MidtransWebhookRequest{
		OrderID:           res.OrderID,
		StatusCode:        "200",
		GrossAmount:       "49000.00",
		SignatureKey:      wrongSig,
		TransactionStatus: "settlement",
		Currency:          "IDR",
	}, nil); !errors.Is(err, ErrInvalidWebhookSignature) {
		t.Fatalf("expected ErrInvalidWebhookSignature when signed with ServerKey instead of SignatureKey, got %v", err)
	}

	// Webhook signed with SignatureKey must succeed and grant Pro
	validSig := ComputeMidtransSignature(res.OrderID, "200", "49000.00", signatureKey)
	if err := uc.HandleMidtransWebhook(context.Background(), &MidtransWebhookRequest{
		OrderID:           res.OrderID,
		StatusCode:        "200",
		GrossAmount:       "49000.00",
		SignatureKey:      validSig,
		TransactionStatus: "settlement",
		PaymentType:       "qris",
		TransactionID:     "tx-sig-1",
		Currency:          "IDR",
	}, nil); err != nil {
		t.Fatalf("expected webhook signed with SignatureKey to succeed, got %v", err)
	}
	if repo.txs[res.OrderID].Status != "paid" || repo.proGranted["user-sig"] != 30 || len(cache.invalidated) != 1 {
		t.Fatalf("expected paid + 30 Pro days + 1 cache invalidation, got status=%s days=%d inv=%d",
			repo.txs[res.OrderID].Status, repo.proGranted["user-sig"], len(cache.invalidated))
	}

	// Midtrans Dashboard Test Notification signed with SignatureKey must return nil (200 OK)
	testOrderID := "payment_notif_test_12345"
	testSig := ComputeMidtransSignature(testOrderID, "200", "10000.00", signatureKey)
	if err := uc.HandleMidtransWebhook(context.Background(), &MidtransWebhookRequest{
		OrderID:           testOrderID,
		StatusCode:        "200",
		GrossAmount:       "10000.00",
		SignatureKey:      testSig,
		TransactionStatus: "settlement",
		Currency:          "IDR",
	}, nil); err != nil {
		t.Fatalf("expected dashboard test notification signed with SignatureKey to succeed, got %v", err)
	}
}
