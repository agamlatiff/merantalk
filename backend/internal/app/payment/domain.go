package payment

import (
	"context"
	"encoding/json"
	"time"

	"merantalk/backend/internal/shared/apperror"
)

// Domain errors for the payment bounded context.
var (
	ErrPaymentUnavailable      = apperror.NewServiceUnavailableError("PAYMENT_UNAVAILABLE", "layanan pembayaran sedang tidak tersedia saat ini")
	ErrInvalidPlanCode         = apperror.NewBadRequestError("INVALID_PLAN_CODE", "kode paket langganan tidak valid", nil)
	ErrPaymentNotFound         = apperror.NewNotFoundError("PAYMENT_NOT_FOUND", "transaksi pembayaran tidak ditemukan")
	ErrInvalidWebhookSignature = apperror.NewUnauthorizedError("INVALID_WEBHOOK_SIGNATURE", "tanda tangan webhook tidak valid")
	ErrInvalidWebhookPayload   = apperror.NewBadRequestError("INVALID_WEBHOOK_PAYLOAD", "payload webhook pembayaran tidak valid", nil)
	ErrTooManyPendingOrders    = apperror.NewBadRequestError("TOO_MANY_PENDING_ORDERS", "terlalu banyak transaksi menunggu pembayaran, selesaikan transaksi sebelumnya terlebih dahulu", nil)
)

const (
	MaxActivePendingOrders = 3
	PendingReuseWindow     = 15 * time.Minute
)

// PlanSpec defines the immutable server-side SSOT pricing catalog.
type PlanSpec struct {
	Code         string
	AmountIDR    int
	DurationDays int
	ItemLabel    string // Must remain <= 50 chars for Midtrans item_details.name
}

// PlanCatalog is the single source of truth for Merantalk Pro pricing.
var PlanCatalog = map[string]PlanSpec{
	"monthly": {
		Code:         "monthly",
		AmountIDR:    49000,
		DurationDays: 30,
		ItemLabel:    "Merantalk Pro — Bulanan (30 Hari)",
	},
	"semiannual": {
		Code:         "semiannual",
		AmountIDR:    239000,
		DurationDays: 180,
		ItemLabel:    "Merantalk Pro — 6 Bulan (180 Hari)",
	},
	"annual": {
		Code:         "annual",
		AmountIDR:    399000,
		DurationDays: 365,
		ItemLabel:    "Merantalk Pro — Tahunan (365 Hari)",
	},
}

// Transaction represents a row in public.payment_transactions.
type Transaction struct {
	ID                        string     `json:"id"`
	OrderID                   string     `json:"order_id"`
	UserID                    string     `json:"-"`
	PlanCode                  string     `json:"plan_code"`
	AmountIDR                 int        `json:"amount_idr"`
	DurationDays              int        `json:"duration_days"`
	Status                    string     `json:"status"`
	SnapToken                 *string    `json:"snap_token,omitempty"`
	RedirectURL               *string    `json:"redirect_url,omitempty"`
	PaymentType               *string    `json:"payment_type,omitempty"`
	MidtransTransactionID     *string    `json:"midtrans_transaction_id,omitempty"`
	MidtransTransactionStatus *string    `json:"midtrans_transaction_status,omitempty"`
	PaidAt                    *time.Time `json:"paid_at,omitempty"`
	CreatedAt                 time.Time  `json:"created_at"`
	UpdatedAt                 time.Time  `json:"updated_at"`
}

// CheckoutRequest accepts ONLY plan_code; amount is always resolved server-side.
type CheckoutRequest struct {
	PlanCode string `json:"plan_code" binding:"required,max=24"`
}

// CheckoutResponse returns Snap token and client configuration for checkout popup.
type CheckoutResponse struct {
	OrderID      string `json:"order_id"`
	PlanCode     string `json:"plan_code"`
	AmountIDR    int    `json:"amount_idr"`
	SnapToken    string `json:"snap_token"`
	RedirectURL  string `json:"redirect_url"`
	ClientKey    string `json:"client_key"`
	IsProduction bool   `json:"is_production"`
}

// TransactionStatusResponse returns transaction status alongside latest user subscription fields.
type TransactionStatusResponse struct {
	Transaction           Transaction `json:"transaction"`
	SubscriptionTier      string      `json:"subscription_tier"`
	SubscriptionExpiresAt *time.Time  `json:"subscription_expires_at"`
}

// MidtransWebhookRequest captures Midtrans HTTP notification fields.
type MidtransWebhookRequest struct {
	OrderID           string `json:"order_id"`
	StatusCode        string `json:"status_code"`
	GrossAmount       string `json:"gross_amount"`
	SignatureKey      string `json:"signature_key"`
	TransactionID     string `json:"transaction_id"`
	TransactionStatus string `json:"transaction_status"`
	FraudStatus       string `json:"fraud_status"`
	PaymentType       string `json:"payment_type"`
	Currency          string `json:"currency"`
}

// SnapCreateRequest is sent to Midtrans Snap API.
type SnapCreateRequest struct {
	OrderID       string
	AmountIDR     int
	PlanCode      string
	ItemLabel     string
	CustomerName  string
	CustomerEmail string
}

// SnapCreateResponse is parsed from Midtrans Snap API response.
type SnapCreateResponse struct {
	Token       string `json:"token"`
	RedirectURL string `json:"redirect_url"`
}

// SnapClient abstracts Midtrans Snap HTTP API calls for unit testing.
type SnapClient interface {
	CreateTransaction(ctx context.Context, req SnapCreateRequest) (*SnapCreateResponse, error)
}

// CurriculumCacheInvalidator clears a user's cached curriculum after Pro activation.
type CurriculumCacheInvalidator interface {
	InvalidateCurriculum(ctx context.Context, userID string) error
}

// Repository defines persistence operations for payment_transactions.
type Repository interface {
	FindReusablePendingOrder(ctx context.Context, userID string, planCode string, since time.Time) (*Transaction, error)
	CountRecentPendingOrders(ctx context.Context, userID string, since time.Time) (int, error)
	CreatePendingOrder(ctx context.Context, tx *Transaction) error
	GetByOrderIDForUser(ctx context.Context, orderID string, userID string) (*Transaction, error)
	ListByUser(ctx context.Context, userID string, limit int) ([]Transaction, error)
	ApplyWebhookTx(ctx context.Context, orderID string, targetStatus string, parsedAmountIDR int, paymentType string, midtransTxID string, midtransStatus string, rawPayload json.RawMessage) (affectedUserID string, grantedPro bool, found bool, err error)
}

// Usecase defines payment business operations.
type Usecase interface {
	CreateCheckout(ctx context.Context, userID string, req *CheckoutRequest) (*CheckoutResponse, error)
	HandleMidtransWebhook(ctx context.Context, req *MidtransWebhookRequest, rawBody []byte) error
	ListTransactions(ctx context.Context, userID string) ([]Transaction, error)
	GetTransactionStatus(ctx context.Context, userID string, orderID string) (*TransactionStatusResponse, error)
}
