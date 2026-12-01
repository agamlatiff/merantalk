-- Migration 000024: Add payment_transactions table for Midtrans Pro subscriptions (Task 3)
-- and drop duplicate index idx_user_flashcard_progress_due on user_flashcard_progress (FC-04).
BEGIN;

CREATE TABLE IF NOT EXISTS public.payment_transactions (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    order_id varchar(64) NOT NULL UNIQUE,
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    plan_code varchar(24) NOT NULL CHECK (plan_code IN ('monthly', 'semiannual', 'annual')),
    amount_idr integer NOT NULL CHECK (amount_idr > 0),
    duration_days integer NOT NULL CHECK (duration_days > 0),
    status varchar(24) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'paid', 'failed', 'expired', 'cancelled', 'refunded')),
    snap_token text,
    redirect_url text,
    payment_type varchar(50),
    midtrans_transaction_id varchar(100),
    midtrans_transaction_status varchar(50),
    raw_webhook_payload jsonb,
    paid_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payment_transactions_user_created
    ON public.payment_transactions (user_id, created_at DESC);

-- FC-04: Drop duplicate B-tree index identical to idx_user_flashcard_progress_user_next_review
DROP INDEX IF EXISTS public.idx_user_flashcard_progress_due;

COMMIT;
