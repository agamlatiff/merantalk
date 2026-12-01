-- Migration 000023: Enforce case-insensitive uniqueness on users.email and user_profiles.username (AUTH-08).
BEGIN;

UPDATE public.users
SET email = LOWER(TRIM(email))
WHERE email <> LOWER(TRIM(email));

UPDATE public.user_profiles
SET username = LOWER(TRIM(username))
WHERE username <> LOWER(TRIM(username));

CREATE UNIQUE INDEX IF NOT EXISTS uq_users_email_lower
    ON public.users (LOWER(email));

CREATE UNIQUE INDEX IF NOT EXISTS uq_user_profiles_username_lower
    ON public.user_profiles (LOWER(username));

COMMIT;
