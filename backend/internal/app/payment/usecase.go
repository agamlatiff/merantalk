package payment

import (
	"context"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha512"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"log"
	"math"
	"strconv"
	"strings"
	"time"

	"merantalk/backend/config"
	"merantalk/backend/internal/app/user"
	"merantalk/backend/internal/shared/apperror"
)

type usecase struct {
	repo            Repository
	userRepo        user.Repository
	snapClient      SnapClient
	curriculumCache CurriculumCacheInvalidator
	cfg             config.MidtransConfig
}

// NewUsecase creates a Payment Usecase wired with user lookup, Snap API client, and curriculum cache invalidation.
func NewUsecase(
	repo Repository,
	userRepo user.Repository,
	snapClient SnapClient,
	curriculumCache CurriculumCacheInvalidator,
	cfg config.MidtransConfig,
) Usecase {
	return &usecase{
		repo:            repo,
		userRepo:        userRepo,
		snapClient:      snapClient,
		curriculumCache: curriculumCache,
		cfg:             cfg,
	}
}

func generateOrderID(now time.Time) (string, error) {
	buf := make([]byte, 4)
	if _, err := rand.Read(buf); err != nil {
		return "", fmt.Errorf("generate order entropy: %w", err)
	}
	return fmt.Sprintf("MRT-%d-%s", now.Unix(), strings.ToUpper(hex.EncodeToString(buf))), nil
}

func (u *usecase) CreateCheckout(ctx context.Context, userID string, req *CheckoutRequest) (*CheckoutResponse, error) {
	if strings.TrimSpace(userID) == "" {
		return nil, apperror.ErrUnauthorized
	}
	if req == nil {
		return nil, apperror.ErrBadRequest
	}
	if strings.TrimSpace(u.cfg.ServerKey) == "" || u.snapClient == nil {
		return nil, ErrPaymentUnavailable
	}

	planCode := strings.ToLower(strings.TrimSpace(req.PlanCode))
	plan, ok := PlanCatalog[planCode]
	if !ok {
		return nil, ErrInvalidPlanCode
	}

	now := time.Now().UTC()
	since := now.Add(-PendingReuseWindow)

	// Reuse active pending order for the same plan within 15m (idempotent anti-double-click)
	existing, err := u.repo.FindReusablePendingOrder(ctx, userID, plan.Code, since)
	if err != nil {
		return nil, err
	}
	if existing != nil && existing.SnapToken != nil && *existing.SnapToken != "" {
		redirectURL := ""
		if existing.RedirectURL != nil {
			redirectURL = *existing.RedirectURL
		}
		return &CheckoutResponse{
			OrderID:      existing.OrderID,
			PlanCode:     existing.PlanCode,
			AmountIDR:    existing.AmountIDR,
			SnapToken:    *existing.SnapToken,
			RedirectURL:  redirectURL,
			ClientKey:    u.cfg.ClientKey,
			IsProduction: u.cfg.IsProduction,
		}, nil
	}

	pendingCount, err := u.repo.CountRecentPendingOrders(ctx, userID, since)
	if err != nil {
		return nil, err
	}
	if pendingCount >= MaxActivePendingOrders {
		return nil, ErrTooManyPendingOrders
	}

	customerName := "Pelajar Merantalk"
	customerEmail := ""
	if u.userRepo != nil {
		usr, uErr := u.userRepo.GetByID(ctx, userID)
		if uErr != nil {
			return nil, fmt.Errorf("fetch user for payment checkout: %w", uErr)
		}
		if usr != nil {
			if strings.TrimSpace(usr.Name) != "" {
				customerName = usr.Name
			}
			customerEmail = usr.Email
		}
	}

	orderID, err := generateOrderID(now)
	if err != nil {
		return nil, err
	}

	snapResp, err := u.snapClient.CreateTransaction(ctx, SnapCreateRequest{
		OrderID:       orderID,
		AmountIDR:     plan.AmountIDR,
		PlanCode:      plan.Code,
		ItemLabel:     plan.ItemLabel,
		CustomerName:  customerName,
		CustomerEmail: customerEmail,
	})
	if err != nil {
		return nil, fmt.Errorf("create midtrans snap transaction: %w", err)
	}

	tokenCopy := snapResp.Token
	redirectCopy := snapResp.RedirectURL
	txRecord := &Transaction{
		OrderID:      orderID,
		UserID:       userID,
		PlanCode:     plan.Code,
		AmountIDR:    plan.AmountIDR,
		DurationDays: plan.DurationDays,
		Status:       "pending",
		SnapToken:    &tokenCopy,
		RedirectURL:  &redirectCopy,
	}
	if err := u.repo.CreatePendingOrder(ctx, txRecord); err != nil {
		return nil, err
	}

	return &CheckoutResponse{
		OrderID:      orderID,
		PlanCode:     plan.Code,
		AmountIDR:    plan.AmountIDR,
		SnapToken:    snapResp.Token,
		RedirectURL:  snapResp.RedirectURL,
		ClientKey:    u.cfg.ClientKey,
		IsProduction: u.cfg.IsProduction,
	}, nil
}

// ComputeMidtransSignature computes SHA-512(order_id + status_code + gross_amount + server_key) in lowercase hex.
func ComputeMidtransSignature(orderID, statusCode, rawGrossAmount, serverKey string) string {
	sum := sha512.Sum512([]byte(orderID + statusCode + rawGrossAmount + serverKey))
	return hex.EncodeToString(sum[:])
}

func parseGrossAmountIDR(raw string) (int, error) {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return 0, ErrInvalidWebhookPayload
	}
	f, err := strconv.ParseFloat(trimmed, 64)
	if err != nil || math.IsNaN(f) || math.IsInf(f, 0) || f <= 0 {
		return 0, ErrInvalidWebhookPayload
	}
	rounded := math.Round(f)
	if math.Abs(f-rounded) > 0.0001 {
		return 0, ErrInvalidWebhookPayload
	}
	return int(rounded), nil
}

func mapMidtransTargetStatus(txStatus, fraudStatus string) (string, bool) {
	status := strings.ToLower(strings.TrimSpace(txStatus))
	fraud := strings.ToLower(strings.TrimSpace(fraudStatus))
	switch status {
	case "settlement":
		return "paid", true
	case "capture":
		if fraud == "" || fraud == "accept" {
			return "paid", true
		}
		if fraud == "challenge" {
			return "pending", true
		}
		return "failed", true
	case "pending":
		return "pending", true
	case "expire":
		return "expired", true
	case "cancel":
		return "cancelled", true
	case "deny", "failure":
		return "failed", true
	case "refund", "partial_refund", "chargeback":
		return "refunded", true
	default:
		return "", false
	}
}

func isValidMidtransStatusCode(code string) bool {
	switch strings.TrimSpace(code) {
	case "200", "201", "202", "400", "407":
		return true
	default:
		return false
	}
}

func (u *usecase) HandleMidtransWebhook(ctx context.Context, req *MidtransWebhookRequest, rawBody []byte) error {
	sigKey := u.cfg.WebhookSignatureKey()
	if sigKey == "" {
		return ErrPaymentUnavailable
	}
	if req == nil || strings.TrimSpace(req.OrderID) == "" || strings.TrimSpace(req.StatusCode) == "" ||
		strings.TrimSpace(req.GrossAmount) == "" || strings.TrimSpace(req.SignatureKey) == "" {
		return ErrInvalidWebhookPayload
	}

	expectedSig := ComputeMidtransSignature(req.OrderID, req.StatusCode, req.GrossAmount, sigKey)
	actualSig := strings.ToLower(strings.TrimSpace(req.SignatureKey))
	if !hmac.Equal([]byte(expectedSig), []byte(actualSig)) {
		log.Printf("[SECURITY] midtrans webhook invalid signature for order_id=%s", req.OrderID)
		return ErrInvalidWebhookSignature
	}

	// Validate currency if present
	if curr := strings.TrimSpace(req.Currency); curr != "" && !strings.EqualFold(curr, "IDR") {
		return ErrInvalidWebhookPayload
	}
	if !isValidMidtransStatusCode(req.StatusCode) {
		return ErrInvalidWebhookPayload
	}

	targetStatus, ok := mapMidtransTargetStatus(req.TransactionStatus, req.FraudStatus)
	if !ok {
		return ErrInvalidWebhookPayload
	}

	parsedAmount, err := parseGrossAmountIDR(req.GrossAmount)
	if err != nil {
		return ErrInvalidWebhookPayload
	}

	var sanitizedRaw json.RawMessage
	if len(rawBody) > 0 && json.Valid(rawBody) {
		sanitizedRaw = rawBody
	} else {
		sanitizedRaw = json.RawMessage(`{}`)
	}

	affectedUserID, grantedPro, found, err := u.repo.ApplyWebhookTx(
		ctx,
		req.OrderID,
		targetStatus,
		parsedAmount,
		req.PaymentType,
		req.TransactionID,
		req.TransactionStatus,
		sanitizedRaw,
	)
	if err != nil {
		return err
	}
	if !found {
		// Allow Midtrans Dashboard "Test Notification" to succeed with 200 OK once signature is verified.
		if strings.HasPrefix(req.OrderID, "payment_notif_test_") {
			return nil
		}
		return ErrPaymentNotFound
	}

	if grantedPro && u.curriculumCache != nil && affectedUserID != "" {
		if invErr := u.curriculumCache.InvalidateCurriculum(ctx, affectedUserID); invErr != nil {
			log.Printf("payment: failed to invalidate curriculum cache for user %s: %v", affectedUserID, invErr)
		}
	}
	return nil
}

func (u *usecase) ListTransactions(ctx context.Context, userID string) ([]Transaction, error) {
	if strings.TrimSpace(userID) == "" {
		return nil, apperror.ErrUnauthorized
	}
	items, err := u.repo.ListByUser(ctx, userID, 20)
	if err != nil {
		return nil, err
	}
	if items == nil {
		items = []Transaction{}
	}
	return items, nil
}

func (u *usecase) GetTransactionStatus(ctx context.Context, userID string, orderID string) (*TransactionStatusResponse, error) {
	if strings.TrimSpace(userID) == "" {
		return nil, apperror.ErrUnauthorized
	}
	trimmedOrderID := strings.TrimSpace(orderID)
	if trimmedOrderID == "" || len(trimmedOrderID) > 64 {
		return nil, apperror.ErrBadRequest
	}

	txRecord, err := u.repo.GetByOrderIDForUser(ctx, trimmedOrderID, userID)
	if err != nil {
		return nil, err
	}

	subTier := "free"
	var subExpiresAt *time.Time
	if u.userRepo != nil {
		if usr, uErr := u.userRepo.GetByID(ctx, userID); uErr == nil && usr != nil {
			if usr.SubscriptionTier != "" {
				subTier = usr.SubscriptionTier
			}
			subExpiresAt = usr.SubscriptionExpiresAt
		}
	}

	return &TransactionStatusResponse{
		Transaction:           *txRecord,
		SubscriptionTier:      subTier,
		SubscriptionExpiresAt: subExpiresAt,
	}, nil
}
