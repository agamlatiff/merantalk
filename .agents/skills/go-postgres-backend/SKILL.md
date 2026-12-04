---
name: go-postgres-backend
description: >-
  Merantalk Go 1.25 + Gin + pgx/v5 + Upstash Redis backend engineering skill
  for Vercel Serverless (sin1) and Neon PostgreSQL. Use when designing,
  implementing, debugging, or reviewing Go repositories, SQL queries,
  transactions, caching, concurrency, or serverless performance.
---

# Merantalk Go + PostgreSQL (`pgx/v5`) Backend

Use this skill when building or reviewing code in `backend/` so database access,
Redis caching, and serverless execution stay safe, atomic, and fast on Neon
Serverless PostgreSQL + Upstash Redis + Vercel Go Serverless (`sin1`).

## 1. Layer & Dependency Discipline
- Keep module isolation in `backend/internal/app/<module>/`:
  `handler.go` -> `usecase.go` -> `repository.go` -> `domain.go`.
- Never import another module's concrete `repository.go` or query another domain's internal tables directly; cross-module interactions go through narrow interfaces wired in `backend/cmd/api/main.go`.
- Keep handlers thin: bind/validate HTTP payload, extract `userID` from context, call `usecase`, and map errors via `response.Error(c, err)` and `apperror`.

## 2. `pgx/v5` & Neon PostgreSQL Discipline
- **Parameterized queries only:** Always pass `$1`, `$2`, ... placeholders to `Query`, `QueryRow`, and `Exec`. Never build SQL values with `fmt.Sprintf`.
- **Transaction atomicity (`BeginTx` / `Begin`):** Any workflow updating multiple pillars or state+reward together (e.g., completing a lesson + awarding XP/gems, updating payment status + granting Pro entitlement, streak updates) must run inside one DB transaction with `defer tx.Rollback(ctx)` and explicit `tx.Commit(ctx)`.
- **Row-level correctness & idempotency:**
  - Prefer `INSERT ... ON CONFLICT DO NOTHING / DO UPDATE` or `SELECT ... FOR UPDATE` inside transactions for webhook processing, asset creation (`tts_audio_assets`), and reward grants.
  - Always handle `pgx.ErrNoRows` explicitly (`errors.Is(err, pgx.ErrNoRows)`) and map to domain `NotFound` errors instead of returning raw driver errors.
- **Resource cleanup & timeouts:**
  - Always `defer rows.Close()` immediately after checking `err != nil`, and check `rows.Err()` after iteration loops.
  - Propagate `c.Request.Context()` into every DB, Redis, and HTTP call so aborted client requests cancel DB work promptly.
- **No N+1 queries:** Batch reads with `WHERE id = ANY($1)` or `JOIN` rather than querying inside loops, especially across `sin1` serverless round-trips to Neon.

## 3. Upstash Redis & Stampede Prevention
- **Cache key versioning & bounded TTLs:** Namespace keys cleanly with version prefixes and explicit TTLs (e.g., `audio:tts:v1:<hash>` with 7-day TTL).
- **Graceful degradation on Redis read/write failure:** Non-auth read caches (curriculum, audio lookup) should log/ignore transient Redis errors and fall back to PostgreSQL cleanly rather than failing the user request, while security-critical flows (refresh token validation/rotation) must fail closed.
- **Deduplicate concurrent expensive work:** Use `singleflight.Group` (as in `audio/usecase.go`) or atomic Redis/DB checks to avoid duplicate external API calls under burst traffic.

## 4. Serverless Concurrency & Reliability (`sin1`)
- **No relying on in-memory state across requests:** Vercel Go functions scale horizontally and cold-start; treat process memory as short-lived best-effort only. Persistent state, rate limits, and locks belong in PostgreSQL or Upstash Redis.
- **Outbound HTTP safety:** Always configure `http.Client{Timeout: ...}`, pass `ctx` via `http.NewRequestWithContext`, and wrap `resp.Body` with `io.LimitReader` + `defer resp.Body.Close()`.
- **Testability:** Keep `repository.go` behind interfaces mocked in `mock.go`, so `go test -race ./...` and `go vet ./...` pass offline without live PostgreSQL or Redis.
