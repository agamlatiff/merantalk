package payment

import (
	"encoding/json"
	"io"
	"net/http"
	"time"

	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/shared/middleware"
	"merantalk/backend/internal/shared/response"

	"github.com/gin-gonic/gin"
)

const (
	DefaultCheckoutRateLimit   = 5
	DefaultCheckoutRateMessage = "terlalu banyak permintaan checkout, silakan tunggu sebentar"
)

// Handler handles HTTP endpoints for Midtrans payments.
type Handler struct {
	paymentUsecase  Usecase
	checkoutLimiter gin.HandlerFunc
}

// NewHandler creates a Payment Handler with default in-memory checkout rate limiting.
func NewHandler(paymentUsecase Usecase) *Handler {
	return NewHandlerWithRateLimiter(paymentUsecase, nil)
}

// NewHandlerWithRateLimiter creates a Payment Handler with a custom checkout rate limiter.
func NewHandlerWithRateLimiter(paymentUsecase Usecase, checkoutLimiter gin.HandlerFunc) *Handler {
	if checkoutLimiter == nil {
		checkoutLimiter = middleware.UserOrIPRateLimitMiddleware(DefaultCheckoutRateLimit, time.Minute, DefaultCheckoutRateMessage)
	}
	return &Handler{
		paymentUsecase:  paymentUsecase,
		checkoutLimiter: checkoutLimiter,
	}
}

// CreateCheckout handles POST /api/v1/payments/checkout
func (h *Handler) CreateCheckout(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}
	var req CheckoutRequest
	if !response.BindJSON(c, &req) {
		return
	}
	res, err := h.paymentUsecase.CreateCheckout(c.Request.Context(), userID, &req)
	if err != nil {
		response.Error(c, err)
		return
	}
	response.Success(c, http.StatusCreated, "checkout session created", res)
}

// HandleMidtransWebhook handles POST /api/v1/payments/midtrans/webhook (public, SHA-512 verified)
func (h *Handler) HandleMidtransWebhook(c *gin.Context) {
	rawBody, err := io.ReadAll(io.LimitReader(c.Request.Body, 1<<20))
	if err != nil {
		response.BadRequest(c, "gagal membaca payload webhook")
		return
	}
	var req MidtransWebhookRequest
	if err := json.Unmarshal(rawBody, &req); err != nil {
		response.Error(c, ErrInvalidWebhookPayload)
		return
	}
	if err := h.paymentUsecase.HandleMidtransWebhook(c.Request.Context(), &req, rawBody); err != nil {
		response.Error(c, err)
		return
	}
	response.Success(c, http.StatusOK, "webhook processed", gin.H{"received": true})
}

// ListTransactions handles GET /api/v1/payments/transactions
func (h *Handler) ListTransactions(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}
	items, err := h.paymentUsecase.ListTransactions(c.Request.Context(), userID)
	if err != nil {
		response.Error(c, err)
		return
	}
	response.Success(c, http.StatusOK, "transactions retrieved", items)
}

// GetTransactionStatus handles GET /api/v1/payments/transactions/:order_id
func (h *Handler) GetTransactionStatus(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}
	orderID := c.Param("order_id")
	res, err := h.paymentUsecase.GetTransactionStatus(c.Request.Context(), userID, orderID)
	if err != nil {
		response.Error(c, err)
		return
	}
	response.Success(c, http.StatusOK, "transaction status retrieved", res)
}

// RegisterRoutes mounts the payment endpoints under /api/v1/payments.
func (h *Handler) RegisterRoutes(rg *gin.RouterGroup, authMiddleware gin.HandlerFunc) {
	if authMiddleware == nil {
		panic("payment.Handler.RegisterRoutes requires non-nil authMiddleware")
	}
	limiter := h.checkoutLimiter
	if limiter == nil {
		limiter = middleware.UserOrIPRateLimitMiddleware(DefaultCheckoutRateLimit, time.Minute, DefaultCheckoutRateMessage)
	}
	payments := rg.Group("/payments")
	{
		// Public Midtrans server-to-server webhook (authenticated via SHA-512 signature)
		payments.POST("/midtrans/webhook", h.HandleMidtransWebhook)

		// Authenticated user endpoints
		payments.POST("/checkout", authMiddleware, limiter, h.CreateCheckout)
		payments.GET("/transactions", authMiddleware, h.ListTransactions)
		payments.GET("/transactions/:order_id", authMiddleware, h.GetTransactionStatus)
	}
}
