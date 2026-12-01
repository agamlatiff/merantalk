package payment

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"strings"
	"time"
)

type httpSnapClient struct {
	baseURL    string
	serverKey  string
	httpClient *http.Client
}

// NewSnapClient constructs an HTTP client for Midtrans Snap API with a 15-second timeout.
func NewSnapClient(baseURL, serverKey string) SnapClient {
	return &httpSnapClient{
		baseURL:   strings.TrimSpace(baseURL),
		serverKey: strings.TrimSpace(serverKey),
		httpClient: &http.Client{
			Timeout: 15 * time.Second,
		},
	}
}

func (c *httpSnapClient) CreateTransaction(ctx context.Context, req SnapCreateRequest) (*SnapCreateResponse, error) {
	if c.serverKey == "" || c.baseURL == "" {
		return nil, ErrPaymentUnavailable
	}

	reqCtx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()

	payload := map[string]any{
		"transaction_details": map[string]any{
			"order_id":     req.OrderID,
			"gross_amount": req.AmountIDR,
		},
		"item_details": []map[string]any{
			{
				"id":       req.PlanCode,
				"price":    req.AmountIDR,
				"quantity": 1,
				"name":     req.ItemLabel,
			},
		},
		"customer_details": map[string]any{
			"first_name": req.CustomerName,
			"email":      req.CustomerEmail,
		},
	}

	bodyBytes, err := json.Marshal(payload)
	if err != nil {
		return nil, fmt.Errorf("marshal midtrans snap request: %w", err)
	}

	httpReq, err := http.NewRequestWithContext(reqCtx, http.MethodPost, c.baseURL, bytes.NewReader(bodyBytes))
	if err != nil {
		return nil, fmt.Errorf("create midtrans snap http request: %w", err)
	}
	authHeader := "Basic " + base64.StdEncoding.EncodeToString([]byte(c.serverKey+":"))
	httpReq.Header.Set("Authorization", authHeader)
	httpReq.Header.Set("Content-Type", "application/json")
	httpReq.Header.Set("Accept", "application/json")

	resp, err := c.httpClient.Do(httpReq)
	if err != nil {
		return nil, fmt.Errorf("midtrans snap api request failed: %w", err)
	}
	defer resp.Body.Close()

	respBody, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if err != nil {
		return nil, fmt.Errorf("read midtrans snap response: %w", err)
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return nil, fmt.Errorf("midtrans snap returned status %d", resp.StatusCode)
	}

	var parsed SnapCreateResponse
	if err := json.Unmarshal(respBody, &parsed); err != nil {
		return nil, fmt.Errorf("decode midtrans snap response: %w", err)
	}
	if strings.TrimSpace(parsed.Token) == "" {
		return nil, fmt.Errorf("midtrans snap response missing token")
	}
	return &parsed, nil
}
