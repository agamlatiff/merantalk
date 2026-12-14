package payment

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"time"

	"merantalk/backend/infrastructure/postgres"
	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/shared/progression"

	"github.com/jackc/pgx/v5"
)

type postgresRepository struct {
	db *postgres.PostgresDB
}

// NewRepository creates a PostgreSQL-backed payment repository.
func NewRepository(db *postgres.PostgresDB) Repository {
	return &postgresRepository{db: db}
}

func (r *postgresRepository) FindReusablePendingOrder(ctx context.Context, userID string, planCode string, since time.Time) (*Transaction, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return nil, err
	}
	var t Transaction
	err := r.db.Pool.QueryRow(
		ctx,
		`SELECT id::text, order_id, user_id::text, plan_code, amount_idr, duration_days, status,
		        snap_token, redirect_url, payment_type, midtrans_transaction_id, midtrans_transaction_status,
		        paid_at, created_at, updated_at
		 FROM payment_transactions
		 WHERE user_id = $1::uuid
		   AND plan_code = $2
		   AND status = 'pending'
		   AND snap_token IS NOT NULL
		   AND snap_token <> ''
		   AND created_at >= $3
		 ORDER BY created_at DESC
		 LIMIT 1`,
		userID, planCode, since,
	).Scan(
		&t.ID, &t.OrderID, &t.UserID, &t.PlanCode, &t.AmountIDR, &t.DurationDays, &t.Status,
		&t.SnapToken, &t.RedirectURL, &t.PaymentType, &t.MidtransTransactionID, &t.MidtransTransactionStatus,
		&t.PaidAt, &t.CreatedAt, &t.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("find reusable pending order: %w", err)
	}
	return &t, nil
}

func (r *postgresRepository) CountRecentPendingOrders(ctx context.Context, userID string, since time.Time) (int, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return 0, err
	}
	var count int
	err := r.db.Pool.QueryRow(
		ctx,
		`SELECT COUNT(*)::int
		 FROM payment_transactions
		 WHERE user_id = $1::uuid AND status = 'pending' AND created_at >= $2`,
		userID, since,
	).Scan(&count)
	if err != nil {
		return 0, fmt.Errorf("count recent pending orders: %w", err)
	}
	return count, nil
}

func (r *postgresRepository) CreatePendingOrder(ctx context.Context, t *Transaction) error {
	if err := apperror.ValidateUserUUID(t.UserID); err != nil {
		return err
	}
	tx, err := r.db.Pool.Begin(ctx)
	if err != nil {
		return fmt.Errorf("begin create pending order tx: %w", err)
	}
	defer progression.RollbackTx(ctx, tx, "payment.CreatePendingOrder")

	if _, err := tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtextextended('pay_checkout:' || $1, 0))`, t.UserID); err != nil {
		return fmt.Errorf("acquire checkout advisory lock: %w", err)
	}

	var recentPending int
	if err := tx.QueryRow(
		ctx,
		`SELECT COUNT(*)
		 FROM payment_transactions
		 WHERE user_id = $1::uuid
		   AND status = 'pending'
		   AND created_at >= NOW() - INTERVAL '15 minutes'`,
		t.UserID,
	).Scan(&recentPending); err != nil {
		return fmt.Errorf("recheck pending orders under lock: %w", err)
	}
	if recentPending >= MaxActivePendingOrders {
		return ErrTooManyPendingOrders
	}

	err = tx.QueryRow(
		ctx,
		`INSERT INTO payment_transactions (
			order_id, user_id, plan_code, amount_idr, duration_days, status, snap_token, redirect_url
		) VALUES ($1, $2::uuid, $3, $4, $5, 'pending', $6, $7)
		RETURNING id::text, created_at, updated_at`,
		t.OrderID, t.UserID, t.PlanCode, t.AmountIDR, t.DurationDays, t.SnapToken, t.RedirectURL,
	).Scan(&t.ID, &t.CreatedAt, &t.UpdatedAt)
	if err != nil {
		return fmt.Errorf("insert payment transaction: %w", err)
	}
	t.Status = "pending"

	if err := tx.Commit(ctx); err != nil {
		return fmt.Errorf("commit create pending order tx: %w", err)
	}
	return nil
}

func (r *postgresRepository) GetByOrderIDForUser(ctx context.Context, orderID string, userID string) (*Transaction, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return nil, err
	}
	var t Transaction
	err := r.db.Pool.QueryRow(
		ctx,
		`SELECT id::text, order_id, user_id::text, plan_code, amount_idr, duration_days, status,
		        snap_token, redirect_url, payment_type, midtrans_transaction_id, midtrans_transaction_status,
		        paid_at, created_at, updated_at
		 FROM payment_transactions
		 WHERE order_id = $1 AND user_id = $2::uuid`,
		orderID, userID,
	).Scan(
		&t.ID, &t.OrderID, &t.UserID, &t.PlanCode, &t.AmountIDR, &t.DurationDays, &t.Status,
		&t.SnapToken, &t.RedirectURL, &t.PaymentType, &t.MidtransTransactionID, &t.MidtransTransactionStatus,
		&t.PaidAt, &t.CreatedAt, &t.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrPaymentNotFound
		}
		return nil, fmt.Errorf("get payment transaction by order_id: %w", err)
	}
	return &t, nil
}

func (r *postgresRepository) ListByUser(ctx context.Context, userID string, limit int) ([]Transaction, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return nil, err
	}
	if limit <= 0 || limit > 50 {
		limit = 20
	}
	rows, err := r.db.Pool.Query(
		ctx,
		`SELECT id::text, order_id, user_id::text, plan_code, amount_idr, duration_days, status,
		        snap_token, redirect_url, payment_type, midtrans_transaction_id, midtrans_transaction_status,
		        paid_at, created_at, updated_at
		 FROM payment_transactions
		 WHERE user_id = $1::uuid
		 ORDER BY created_at DESC
		 LIMIT $2`,
		userID, limit,
	)
	if err != nil {
		return nil, fmt.Errorf("list user payment transactions: %w", err)
	}
	defer rows.Close()

	var result []Transaction
	for rows.Next() {
		var t Transaction
		if err := rows.Scan(
			&t.ID, &t.OrderID, &t.UserID, &t.PlanCode, &t.AmountIDR, &t.DurationDays, &t.Status,
			&t.SnapToken, &t.RedirectURL, &t.PaymentType, &t.MidtransTransactionID, &t.MidtransTransactionStatus,
			&t.PaidAt, &t.CreatedAt, &t.UpdatedAt,
		); err != nil {
			return nil, fmt.Errorf("scan payment transaction: %w", err)
		}
		result = append(result, t)
	}
	return result, rows.Err()
}

func (r *postgresRepository) ApplyWebhookTx(
	ctx context.Context,
	orderID string,
	targetStatus string,
	parsedAmountIDR int,
	paymentType string,
	midtransTxID string,
	midtransStatus string,
	rawPayload json.RawMessage,
) (affectedUserID string, grantedPro bool, found bool, err error) {
	tx, err := r.db.Pool.Begin(ctx)
	if err != nil {
		return "", false, false, fmt.Errorf("begin payment webhook tx: %w", err)
	}
	defer progression.RollbackTx(ctx, tx, "payment.ApplyWebhookTx")

	var (
		userID       string
		amountIDR    int
		durationDays int
		currentStat  string
	)
	err = tx.QueryRow(
		ctx,
		`SELECT user_id::text, amount_idr, duration_days, status
		 FROM payment_transactions
		 WHERE order_id = $1
		 FOR UPDATE`,
		orderID,
	).Scan(&userID, &amountIDR, &durationDays, &currentStat)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return "", false, false, nil
		}
		return "", false, false, fmt.Errorf("lock payment transaction for webhook: %w", err)
	}

	if parsedAmountIDR != amountIDR {
		return "", false, true, ErrInvalidWebhookPayload
	}

	// Out-of-order & replay protection: terminal statuses (paid, refunded, cancelled, expired, failed)
	// cannot transition back to paid or pending. Only paid -> refunded is allowed.
	if currentStat == "refunded" || currentStat == "cancelled" || currentStat == "expired" || currentStat == "failed" {
		if err := tx.Commit(ctx); err != nil {
			return "", false, true, fmt.Errorf("commit idempotent terminal webhook tx: %w", err)
		}
		return userID, false, true, nil
	}

	if currentStat == "paid" {
		if targetStatus != "refunded" {
			if err := tx.Commit(ctx); err != nil {
				return "", false, true, fmt.Errorf("commit idempotent paid webhook tx: %w", err)
			}
			return userID, false, true, nil
		}
		_, err = tx.Exec(
			ctx,
			`UPDATE payment_transactions
			 SET status = 'refunded',
			     payment_type = COALESCE(NULLIF($2, ''), payment_type),
			     midtrans_transaction_id = COALESCE(NULLIF($3, ''), midtrans_transaction_id),
			     midtrans_transaction_status = COALESCE(NULLIF($4, ''), midtrans_transaction_status),
			     raw_webhook_payload = $5::jsonb,
			     updated_at = NOW()
			 WHERE order_id = $1`,
			orderID, paymentType, midtransTxID, midtransStatus, postgres.NullableJSONText(rawPayload),
		)
		if err != nil {
			return "", false, true, fmt.Errorf("update refunded payment transaction: %w", err)
		}
		// Revoke or trim non-lifetime Pro subscription by refunded durationDays
		tag, revErr := tx.Exec(
			ctx,
			`UPDATE users
			 SET subscription_tier = CASE
			         WHEN subscription_expires_at - ($2::int * INTERVAL '1 day') <= NOW() THEN 'free'
			         ELSE 'pro'
			     END,
			     subscription_expires_at = CASE
			         WHEN subscription_expires_at - ($2::int * INTERVAL '1 day') <= NOW() THEN NULL
			         ELSE subscription_expires_at - ($2::int * INTERVAL '1 day')
			     END,
			     updated_at = NOW()
			 WHERE id = $1::uuid
			   AND subscription_tier = 'pro'
			   AND subscription_expires_at IS NOT NULL`,
			userID, durationDays,
		)
		if revErr != nil {
			return "", false, true, fmt.Errorf("revoke refunded user pro subscription: %w", revErr)
		}
		if err := tx.Commit(ctx); err != nil {
			return "", false, true, fmt.Errorf("commit refunded webhook tx: %w", err)
		}
		return userID, tag.RowsAffected() > 0, true, nil
	}

	if targetStatus == "paid" {
		_, err = tx.Exec(
			ctx,
			`UPDATE payment_transactions
			 SET status = 'paid',
			     paid_at = NOW(),
			     payment_type = COALESCE(NULLIF($2, ''), payment_type),
			     midtrans_transaction_id = COALESCE(NULLIF($3, ''), midtrans_transaction_id),
			     midtrans_transaction_status = COALESCE(NULLIF($4, ''), midtrans_transaction_status),
			     raw_webhook_payload = $5::jsonb,
			     updated_at = NOW()
			 WHERE order_id = $1`,
			orderID, paymentType, midtransTxID, midtransStatus, postgres.NullableJSONText(rawPayload),
		)
		if err != nil {
			return "", false, true, fmt.Errorf("mark payment transaction paid: %w", err)
		}

		// Protect Lifetime Pro (subscription_tier = 'pro' AND subscription_expires_at IS NULL)
		_, err = tx.Exec(
			ctx,
			`UPDATE users
			 SET subscription_tier = 'pro',
			     subscription_expires_at = CASE
			         WHEN subscription_tier = 'pro' AND subscription_expires_at IS NULL THEN NULL
			         ELSE GREATEST(COALESCE(subscription_expires_at, NOW()), NOW()) + ($2::int * INTERVAL '1 day')
			     END,
			     updated_at = NOW()
			 WHERE id = $1::uuid`,
			userID, durationDays,
		)
		if err != nil {
			return "", false, true, fmt.Errorf("activate user pro subscription: %w", err)
		}
		grantedPro = true
	} else {
		_, err = tx.Exec(
			ctx,
			`UPDATE payment_transactions
			 SET status = $2,
			     payment_type = COALESCE(NULLIF($3, ''), payment_type),
			     midtrans_transaction_id = COALESCE(NULLIF($4, ''), midtrans_transaction_id),
			     midtrans_transaction_status = COALESCE(NULLIF($5, ''), midtrans_transaction_status),
			     raw_webhook_payload = $6::jsonb,
			     updated_at = NOW()
			 WHERE order_id = $1`,
			orderID, targetStatus, paymentType, midtransTxID, midtransStatus, postgres.NullableJSONText(rawPayload),
		)
		if err != nil {
			return "", false, true, fmt.Errorf("update payment transaction status: %w", err)
		}
	}

	if err := tx.Commit(ctx); err != nil {
		return "", false, true, fmt.Errorf("commit payment webhook tx: %w", err)
	}
	return userID, grantedPro, true, nil
}
