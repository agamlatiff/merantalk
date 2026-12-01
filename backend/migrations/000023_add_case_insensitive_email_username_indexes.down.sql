-- Rollback Migration 000023: Drop case-insensitive unique indexes on email and username.
BEGIN;

DROP INDEX IF EXISTS public.uq_users_email_lower;
DROP INDEX IF EXISTS public.uq_user_profiles_username_lower;

COMMIT;
