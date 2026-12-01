# Audit, Verification & Honest Reporting Discipline

## 1. No False Certainty (Evidence-Only Reporting)
- **Strictly prohibited:** Claiming a plan, blueprint, or codebase is *"100% aman"*, *"0 celah"*, or *"dijamin bebas bug"* based on partial static file reads.
- Every audit or readiness report MUST explicitly distinguish:
  1. **Directly Verified:** Exact file paths, line ranges, migrations, or commands actually inspected/executed.
  2. **Not Yet Checked / Runtime-Dependent:** Any paths not opened or invariants that can only be proven by compiler, automated tests, migration round-trips, or live runtime execution.

## 2. Full Call-Graph, Read-Before-Write & Full-Function Gate (No Sampling)
- Never sample 1–2 primary files and assume secondary consumers behave the same.
- **Read-Before-Write Gate:** Never write a service audit report (`todo/todo_<service>.md`) until **100% of production files** in that service **plus** its boundary files (`router.go`, `middleware/*`, `config.go`, `vercel.json`, `shared/types/*`, `api.ts`, `openapi.yaml`) have been enumerated and inspected.
- **Full-Function Gate (Anti False Positive):** Before flagging a missing lock, guard, or validation inside any function, always read from the function's opening signature (`func ... {`) through its closing brace — never start reading mid-function.
- Whenever planning, editing, or auditing a table, column, function, endpoint, query key, or shared UI component:
  1. Run a repo-wide search returning **full paths** (never infer a folder from a basename such as `repository.go` or `usecase.go`).
  2. Inspect **every consumer**, including secondary surfaces (right/left sidebars, mobile menus, tab count badges, modals, guest flows, auth/onboarding redirects, and shared type definitions).
  3. **4-Way Schema/Type Parity:** Compare all four layers side by side in one pass: **SQL/Go struct ↔ OpenAPI ↔ `shared/types/*.ts` ↔ Zod/store schemas**.
  4. **Mock, Test & Constraint Impact:** Whenever an item changes an interface, error sentinel, HTTP status, or unique index, inspect `mock.go`, `*_test.go`, and all `switch pgErr.ConstraintName` handlers upfront before writing the spec.

## 3. Hybrid Audit Mode (When to Audit Vertically vs. Horizontally)
Choose the audit structure based on the development stage — do not rely on only one:
1. **Planning & Feature Implementation → Vertical Slice Audit (End-to-End):**
   - Trace each feature/task from end to end (DB → Backend → Cache → Frontend → Docs) and explicitly verify **cross-layer boundary contracts** (e.g., Guest callers vs. `authMiddleware`, DB bundle item credits vs. FE stock labels, Redis cache TTL vs. mutations in another service, Pro trial status vs. Pricing CTA visibility).
2. **Pre-Release / Production Hardening → Horizontal Layer Sweep (Parallel):**
   - After feature work is implemented and before major production deploys, run a parallel sweep per layer (**Database**, **Backend & Security**, **Frontend**, **DevOps & Infrastructure**) to catch systemic cross-feature issues.

## 4. Single-Pass Multi-Layer Audit Checklist
When validating or auditing a feature plan or release candidate, cover all five dimensions in **one thorough pass** rather than piecemeal follow-ups:
1. **Database & Migrations:** Sequential migration numbering with zero gaps; all `CHECK`, `FK`, `UNIQUE`, and `NOT NULL` constraints (including `user_activity_logs` whitelists); `NULL` semantic edge cases (e.g., `subscription_expires_at IS NULL` = lifetime Pro); lossless `.down.sql`.
2. **Backend, Security & Caching:** Auth vs. public route placement (verify Guest callers do not trigger `401`); `apperror` → `response` HTTP status mapping; concurrency & idempotency (`SELECT ... FOR UPDATE`, `pg_advisory_xact_lock`, out-of-order/replay webhooks); every Redis cache invalidated on write (curriculum, leaderboard, etc.); all SQL queries scanning a modified struct (e.g., `UpdateProfile` CTEs alongside `FindByID`).
3. **Frontend Consumers & UX:** All components consuming changed API shapes, paginated queries (badge counters must use `total_count`, sidebars must not rely on partial page slices), inline object prop wrappers (e.g., `<UserAvatar user={{ ... }} />`), `FRIENDLY_API_ERROR_BY_CODE` error mappings, script-loader retry recovery, and full redirect chains (`Login ↔ Register ↔ OAuth ↔ Onboarding`).
4. **DevOps & Infrastructure:** Required production/Vercel environment variables (`CORS_ALLOWED_ORIGINS`, payment keys, etc.) and safe degradation when optional keys are absent; HTTP security headers (`COOP`, CORS, CSP) compatible with OAuth and payment popups; `/api/v1/health` verification; selective Redis cache key invalidation only (**never** `FLUSHDB` on production Redis so active user sessions remain intact).
5. **Adversarial Red-Team & Cross-File Timing Matrix:**
   - Malformed cursors/inputs (return `400`, never `500`), cross-slot/ID injection whitelists, double-click races, and bundle/instant item UI stock labels.
   - **Mandatory 5 Cross-File Interaction Scenarios:**
     1. **Expired access token (>15m)** on `Auth`, `OptionalAuth`, and `isAuthBypassPath` routes (including client clock-skew protection).
     2. **In-flight request vs. Logout / Account Switch** (e.g., `/auth/refresh` resolving after `logout()` must never write zombie tokens back into store memory).
     3. **Router Guard ↔ Navigation races** (`ProtectedRoute`, `GuestRoute`, `OnboardingRoute` re-rendering on Zustand updates vs. imperative `navigate(...)`).
     4. **Guest `401` safety** (unauthenticated `401` must never wipe Guest trial progress in `localStorage`/`sessionStorage`).
     5. **Transient Redis/DB failure** (`503` vs. fake `401` to avoid client refresh storms) and Vercel proxy IP headers (`TrustedPlatform` vs. `X-Forwarded-For` spoofing).

## 5. Compiler, Test & Runtime Are the Final Arbiter
- Static document/code audits catch design defects early, but final sign-off requires passing actual execution gates: `go vet ./...`, `go test -count=1 ./...`, `npx eslint .`, `npm run build`, lossless migration `up → down → up`, and live/sandbox endpoint checks.

## 6. Policy Precedence
- This rule operates alongside `scope-and-goal-discipline.md`, `minimal-diff-policy.md`, and `technical-standards.md`. All code modifications still require explicit user permission beforehand.
