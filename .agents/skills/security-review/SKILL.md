---
name: security-review
description: >-
  Merantalk security and vulnerability audit skill for Go/Gin + PostgreSQL/Redis
  backends and React 19/TypeScript SPAs on Vercel. Use when reviewing PRs,
  auditing endpoints, hardening auth, payment, audio, or CSP/CORS configs, or
  verifying vulnerability fixes before deploy.
---

# Merantalk Security Review

Perform evidence-based, source-to-sink security reviews tailored to Merantalk's
stack (Go 1.25 + Gin + `pgx/v5` + Upstash Redis on Vercel `sin1`, React 19 +
Vite SPA on Vercel, Midtrans Snap/webhooks, and Cloud TTS + Blob/R2).

Complement `.agents/rules/technical-standards.md` without duplicating basics.

## 1. Audit Rules & Verdict Discipline
- **Trace source to sink:** Follow attacker-controlled inputs (query params, path params, JSON bodies, headers, webhooks, `localStorage`) through `handler.go` -> `usecase.go` -> `repository.go` / SQL / outbound HTTP / DOM.
- **Evidence before claims:** Every reported vulnerability must cite exact `file:line` paths and observed code paths. Classify findings as:
  - `TRUE POSITIVE`: Verified exploitable or missing control in current code.
  - `FALSE POSITIVE`: Mitigated upstream/downstream (explain where).
  - `NEEDS-INFO`: Unverified config/runtime state (e.g., Vercel Dashboard env vars).
- **Secret hygiene:** Never print or paste secret values from `.env`, JWT secrets, DB DSNs, API keys, or webhook keys into outputs, logs, or responses.

## 2. Merantalk Threat Checklist

### A. Authentication, Sessions & Access Control (OWASP A01 / A07)
- Verify protected routes under `backend/internal/shared/router/` attach auth middleware and derive `userID` from verified JWT claims (`c.GetString("userID")`), never from client-supplied request body/query IDs (**IDOR/BOLA prevention**).
- Check `backend/internal/app/auth/`:
  - Refresh tokens rotate cleanly in Redis and revoke on reuse/logout/logout-all.
  - Google OAuth flow validates identity/claims server-side without trusting raw client profile assertions.
  - Passwords use strong hashing (`bcrypt`/Argon2) and `password_hash` is never serialized in DTOs.
  - Rate limiters (`Login`, `Register`, `Google`, `Refresh`) are wired per operation and fail safely.

### B. Payment & Webhook Integrity (`backend/internal/app/payment/`)
- **Webhook authenticity:** Midtrans webhook handlers (`HandleMidtransWebhook`) must verify SHA-512 signature using server secret (`server_key`) over the expected payload fields before trusting status updates, and bound body size (`io.LimitReader`).
- **Idempotency & anti-replay:** Concurrent or duplicate webhook deliveries must not grant Pro entitlements, XP, or gems twice. Check transaction state transitions and DB unique/row locks.
- **Server-authoritative pricing:** Checkout amount, plan SKU, and expiry duration must be resolved server-side, never trusted from client payload.

### C. Input, SQL, SSRF & Outbound Requests (`pgx/v5` & `audio/`)
- **SQL injection:** All `repository.go` queries must use positional parameters (`$1`, `$2`, ...). Reject string formatting (`fmt.Sprintf`) inside SQL query text or unvalidated `ORDER BY` / dynamic column names.
- **Outbound HTTP / SSRF:** For `audio/` TTS & storage clients and `auth/` OAuth HTTP calls:
  - Enforce explicit `http.Client` timeouts (fit within Vercel Serverless limits).
  - Bound response reads (`io.LimitReader`).
  - Never fetch arbitrary user-supplied URLs; validate text length (`MaxAudioTextRunes`) and strict locale/provider whitelists before hitting external APIs.
- **Payload limits:** Verify JSON/body size caps return `413` cleanly without panics or stack-trace leakage.

### D. Frontend XSS, Token Handling & Edge Headers (`frontend/`)
- **No unsafe DOM sinks:** Flag `dangerouslySetInnerHTML`, `eval`, unsanitized `href="javascript:..."`, or unvalidated external redirects.
- **Client storage & tokens (`frontend/src/shared/services/api.ts`):** Verify auth interceptors clear session cleanly on refresh failure, never log tokens, and never leak server-only secrets via `VITE_*` build env vars.
- **Browser security headers (`frontend/vercel.json`):** Verify `Content-Security-Policy` (`media-src`, `connect-src`, `frame-src`, `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `Strict-Transport-Security` remain intact when adding new 3rd-party domains (Midtrans, Google OAuth, Vercel Blob, Cloudflare R2).
- **CORS (`backend/config/`):** Reject wildcard `*` origins alongside credentialed requests; validate against explicit `CORS_ALLOWED_ORIGINS`.

### E. Abuse, Rate Limiting & Error Leakage
- Public or expensive endpoints (`/auth/*`, `/payments/checkout`, `/audio/pronounce`) must enforce Redis-backed or middleware rate limiting (`UserOrIPRateLimitMiddleware`).
- HTTP responses must return sanitized domain messages via `apperror` / `response.Error`; raw `pgx` SQL errors, upstream API keys, or stack traces must never reach HTTP clients.

## 3. Output Format for Security Audits
1. **Scope & Trust Boundaries:** Files inspected and entry points traced.
2. **Findings by Severity (`Critical` / `High` / `Medium` / `Low`):**
   - Verdict (`TRUE POSITIVE` / `FALSE POSITIVE` / `NEEDS-INFO`)
   - Location (`file:line`)
   - Data flow & impact
   - Concrete minimal fix (wait for explicit user permission before editing code)
3. **Verification Plan:** Exact `go test ./...`, `go vet ./...`, `npm run lint`, and `npm run build` commands to confirm after fixes.
