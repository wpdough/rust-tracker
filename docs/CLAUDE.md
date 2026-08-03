# rust-tracker

Tracks Rust (the game) player online/offline status and server activity.

## Monorepo layout

- `apps/backend` — NestJS API
- `packages/*` — shared libraries (added as needed)
- pnpm workspaces + Turborepo for task orchestration

## Stack

- Package manager: pnpm (via corepack, pinned in root `package.json`)
- Backend framework: NestJS
- Database: PostgreSQL
- ORM: Drizzle

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the reasoning behind these choices and a running log of future decisions.

## External data sources

Player data comes from the Steam Web API (identity, bans, global playtime) and the BattleMetrics
API (live status, per-server sessions/playtime) — see [data-sources.md](./data-sources.md) for the
exact endpoints, fields, and the SteamID↔BattleMetrics matching strategy (there's no direct
lookup; it's inferred). BattleMetrics now requires an authenticated token backed by an active
subscription for every request — token lives in `apps/backend/.env` (gitignored), never commit it.

## Rules

- Record any non-obvious architectural or technology choice in `docs/ARCHITECTURE.md` as a new dated entry — don't just make the call silently.
- Don't add an ORM/database abstraction beyond Drizzle, and don't introduce a second database engine, without a new ADR entry explaining why.
- Keep backend code inside `apps/backend`; only promote code to `packages/*` once a second consumer actually needs it.
- Run `pnpm build` / `pnpm dev` / `pnpm lint` / `pnpm test` from the repo root (Turborepo fans these out to workspaces) rather than `cd`-ing into `apps/backend`.
