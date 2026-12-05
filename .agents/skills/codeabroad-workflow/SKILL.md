---
name: codeabroad-workflow
description: >-
  Merantalk development workflow aligned with .agents/docs/prd.md,
  .agents/docs/erd.md, docs/api/openapi.yaml, and .agents/rules/*.
  Use whenever planning, implementing, testing, or reviewing features in Merantalk.
---

# Merantalk Engineering Workflow

This skill aligns feature delivery with the current repository architecture, documentation, and workspace rules.

## 1. Single Source of Truth (SSOT)
Always consult these sources before designing or modifying features:
- **Product Requirements:** `.agents/docs/prd.md`
- **Database Schema & Bounded Contexts:** `.agents/docs/erd.md`
- **REST API Contracts:** `docs/api/openapi.yaml`
- **Workspace Rules:**
  - `.agents/rules/minimal-diff-policy.md`
  - `.agents/rules/multi-agent-coordination.md`
  - `.agents/rules/scope-and-goal-discipline.md`
  - `.agents/rules/technical-standards.md`

## 2. Actual Codebase Structure

### Backend (`backend/`)
- **Entrypoint:** `backend/cmd/api/main.go`
- **Shared Core:** `backend/internal/shared/` (`apperror`, `middleware`, `response`, `router`)
- **Feature Modules:** `backend/internal/app/<module>/`
  - Typical module files: `domain.go`, `repository.go`, `usecase.go`, `handler.go`, `mock.go`, `usecase_test.go`, `handler_test.go`
  - Dependency direction: `handler` -> `usecase` -> `repository` -> `domain`
- **Migrations:** `backend/migrations/` (sequential `.up.sql` and `.down.sql` pairs)

### Frontend (`frontend/src/`)
- **App Entry & Routing:** `frontend/src/App.tsx`, `frontend/src/main.tsx`
- **Shared Layer:** `frontend/src/shared/`
  - UI & Layout: `shared/components/ui/`, `shared/components/layout/`
  - Design Tokens: `shared/tokens/` (`colorTokens.ts`, `elevationTokens.ts`, `hapticTokens.ts`, `layoutTokens.ts`, `soundTokens.ts`, `typographyTokens.ts`)
  - API & State Helpers: `shared/services/api.ts`, `shared/types/api.ts`, `shared/hooks/`, `shared/utils/`
- **Feature Modules:** `frontend/src/features/<feature>/` (`components`, `hooks`, `pages`, `services`, `store`, `types`, `utils`)

## 3. Feature Execution Lifecycle
1. **Contract & Scope Lock:** Verify requirements against `prd.md`, `erd.md`, and `docs/api/openapi.yaml`. Lock DTOs/types and get explicit user permission before editing code.
2. **Database Migration (Sequential):** If schema changes are required, add paired `.up.sql` / `.down.sql` files sequentially and keep normalized pillars (`users`, `user_profiles`, `user_gamification`) intact.
3. **Module Implementation (Parallel-Safe):**
   - Implement backend slice (`domain.go` -> `repository.go` -> `usecase.go` -> `handler.go`) with mock-backed unit tests (`mock.go`, `*_test.go`).
   - Implement frontend slice (`types/` -> `services/` -> `hooks/` -> `components/` -> `pages/`) using `zod` + `react-hook-form`, strict TypeScript (zero `any`), and existing `shared/components/ui/` primitives + `shared/tokens/`.
4. **Sequential Wiring & API Sync:** Wire shared boundaries (`main.go`, `router`, `App.tsx`, `shared/`) sequentially and update `docs/api/openapi.yaml` when endpoints change.
5. **Verification Gate:** Run `go test ./...` and `go vet ./...` in `backend/`, and `npm run build` (`tsc -b && vite build`) and `npm run lint` in `frontend/`.

## 4. Git Workflow (Per-Feature)
1. **Feature Branching:** Implement each feature on a dedicated `feature/<feature-name>` branch (e.g., `feature/srs-deck`, `feature/mock-exam`) matching `.github/workflows/ci.yml` triggers (`feature/**`). Never commit or push directly to `main` or `staging` without explicit user permission.
2. **Pre-Commit CI Parity:** Before committing or opening a PR to `staging`/`main`, ensure the exact CI checks in `.github/workflows/ci.yml` pass (`go vet ./...`, `go test -v -count=1 ./...`, `npx eslint .`, `npm run build`).
3. **Conventional Commits (English):** Commit only after coordinator integration and explicit user approval, using `<type>(<scope>): <description in English>` (e.g., `feat(exercise): ...`, `refactor(auth): ...`, `fix(user): ...`).

## 5. Iterative Audit & Improvement Pattern
When asked to inspect or continuously improve the app across quality dimensions:
1. **Read-Only Multi-Angle Sweep First:** Audit **Design/UX** (responsive layout, states, a11y, Indonesian copy clarity), **Functionality & Reliability** (edge cases, tier gating, auth/guest flows, audio), and **Scalability & Performance** (PostgreSQL/pgx queries, Redis caching, Vite bundle size, Vercel serverless limits) before proposing edits.
2. **Prioritized Proposal (`P0`–`P2`):** Group findings by severity and blast radius, and request explicit user permission for the batch to execute (respecting global code-modification approval rules).
3. **Verify & Report Fresh Results:** After each approved batch, re-run full backend/frontend verification (`go vet ./...`, `go test -count=1 ./...`, `npx eslint .`, `npm test`, `npm run build`) before proposing the next iteration or commit.

## 6. Production Migration, Cache & Dual-Vercel Deploy Runbook
1. **Neon Postgres Migration (Windows & `.env`):**
   - Root `.env` stores discrete database keys (`DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_SSLMODE`) rather than `DATABASE_URL`.
   - On Windows, invoke `migrate` from the repository root with a **relative** path (`migrate -path backend/migrations -database <dsn> up`) because absolute `C:\...` paths fail `file://` URL parsing.
   - Verify `schema_migrations` (`version`, `dirty=false`) and post-migration row counts cleanly.
2. **Selective Redis Cache Invalidation:**
   - Never run `FLUSHDB` on production Upstash Redis (active user sessions reside there). Instead, `SCAN` and `DEL` targeted curriculum keys (`curriculum:*`).
3. **Dual-Project Vercel Verification:**
   - Every production push to `main` deploys two separate Vercel projects: **`merantalk`** (frontend) and **`merantalk-d21r`** (backend API). Always verify both reach `● Ready Production`.
