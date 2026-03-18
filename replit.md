# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `lib/replit-auth-web` (`@workspace/replit-auth-web`)

Browser auth hook for Replit Auth (OIDC). Exports `useAuth()` which provides `{ user, isLoading, isAuthenticated, login, logout }`.

- `login()` — redirects to `/api/login?returnTo=<BASE_URL>`
- `logout()` — redirects to `/api/logout`
- Calls `GET /api/auth/user` with `credentials: "include"` on mount

### `artifacts/music-flashcards` (`@workspace/music-flashcards`)

React + Vite frontend for the A-Level Edexcel Music flashcard app.

- **Purpose**: Flashcard revision tool for A-Level Music set works and wider listening
- **Preview path**: `/` (root)
- **Port**: Uses `PORT` env var (25939 in dev)
- **Features**:
  - Exam countdown timer (Monday 8 June 2026)
  - All 18+ set works across 6 categories with DR T SMITH elements
  - AI answer evaluation via Claude (Anthropic) — calls `/api/evaluate`
  - Spaced repetition: incorrect → back in 3, partially correct → back in 5
  - **User auth**: Replit Auth via `useAuth()` from `@workspace/replit-auth-web`
  - **Progress persistence**: Syncs to server (PostgreSQL) when logged in, falls back to localStorage when not; merges on login by most recently studied deck
  - Daily study goals with ring charts
  - Dark mode only, glassmorphism design, DM Sans + Outfit fonts

**Key files**:
- `src/data/flashcardData.ts` — all set works with full DR T SMITH element data; `Deck` interface includes optional `relatesTo` and `period` fields
- `src/data/widerListeningData.ts` — wider listening decks with `relatesTo` (12 composers) and `period` (Baroque–Contemporary) metadata
- `src/pages/Home.tsx` — countdown timer + daily goals dashboard + daily recommendation
- `src/pages/Flashcards.tsx` — unified flashcard hub with 3 tabs: Set Works accordion, Wider Listening category grid, Edit Cards
- `src/pages/StudySession.tsx` — multi-deck study session; shows piece+composer on each card; tracks study time; handles both Set Works and WL modes
- `src/pages/DeckSetup.tsx` — configure single-deck study session (element filter, difficulty); back button navigates to `/flashcards`
- `src/pages/Study.tsx` — single-deck flashcard study with AI evaluation and spaced repetition
- `src/pages/Progress.tsx` — progress dashboard: Set Works progress, Wider Listening progress, Time Studied section, Daily Goal input (Supabase-synced), Daily Recommendation
- `src/pages/Edit.tsx` — full edit UI; add-piece form includes "Relates to" and "Period" inputs with datalist suggestions
- `src/components/ElementBadge.tsx` — colour-coded DR T SMITH element badges (uses inline styles from `ELEMENT_COLORS`)
- `src/hooks/use-study-state.ts` — localStorage + Supabase progress persistence
- `src/hooks/use-custom-wl.ts` — per-user WL customisations: custom composers/pieces (with relatesTo/period), deleted/renamed overrides, customTags (user-created tag values saved to Supabase)
- `src/hooks/use-study-time.ts` — tracks study session durations in localStorage (30-day rolling); daily goal synced to Supabase `edits` table (`study-goal-minutes` key); exposes `todayMinutes`, `weekMinutes`, `dailyAvgMinutes`, `setGoal`, `recordSession`

**Navigation** (Shell.tsx): Home | Resources | Flashcards | Test Mode | Progress
- `/flashcards` is active for all of: `/flashcards`, `/study-session`, `/decks`, `/study`

**Routes**:
- `/flashcards` — Flashcards.tsx (unified hub; tabs: set-works/wl/edit; `?tab=wl` opens WL tab)
- `/study-session?decks=...&elements=...&mode=...&type=set|wl` — StudySession.tsx
- `/decks/:id` — DeckSetup.tsx (single-deck setup, still accessible but not in main nav flow)
- `/study/:id?elements=...&mode=...` — Study.tsx (single-deck study, still accessible)

**DR T SMITH colour scheme** (all use inline styles via `ELEMENT_COLORS`):
- D (Dynamics) = red/orange | R (Rhythm) = blue | T1 (Tempo) = purple
- S (Structure) = green | M (Melody) = yellow | I (Instrumentation) = pink
- T2 (Tonality) = teal | T3 (Texture) = indigo | H (Harmony) = amber | C (Context) = slate

**API evaluate endpoint**: `POST /api/evaluate` — takes `{question, userAnswer, modelAnswer, element, workTitle}`, returns `{result, score, feedback, modelAnswer}`

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.
