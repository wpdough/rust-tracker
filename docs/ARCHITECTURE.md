# Architectural Decisions

Running log of notable technical decisions for rust-tracker. Newest entries at the top. Each entry: what was decided, why, and what alternatives were considered.

## 2026-08-02 — Player data sourcing: Steam Web API + BattleMetrics, bridged via live roster name-matching

**Decision:** Identity/reputation/global playtime comes from the Steam Web API. Live status,
per-server session history, and per-server playtime come from the BattleMetrics API. There is no
direct API to resolve a SteamID to a BattleMetrics player — we bridge the two ourselves by
catching the player online, resolving their current server via Steam's `gameserverip`, then
matching them against that server's BattleMetrics live roster by display name. See
[data-sources.md](./data-sources.md) for the full field-level reference and exact endpoints.

**Why:** Confirmed by direct testing against the live BattleMetrics API (not just their docs,
which are incomplete/stale) that `include=identifier` never returns a `steamID`-typed identifier
under a subscription-tier token, regardless of query shape — this looks like it's gated behind an
RCON-organization relationship to a server the player has actually used. Rather than requiring us
to self-host/RCON a Rust server just to get identifier access, we treat the missing link as a
permanent constraint and infer the mapping ourselves once, opportunistically, while the target
player is online — then persist it.

**Consequence:** first-time lookups only resolve while the player is currently in-game. Offline
players with no prior recorded mapping can't be matched on that first lookup — a real product
limitation, not an edge case to paper over.

**Alternatives considered:**
- Wait for/request elevated BattleMetrics permissions (RCON-org or direct identifier access) —
  requires either paying for RCON tier and self-hosting a Rust server, or asking BattleMetrics for
  a permission we have no confirmed path to get. Rejected for now as blocked on someone else.
- Skip BattleMetrics entirely and only use Steam's own `playtime_forever` — rejected because it's
  global, not per-server, and gives us none of the session history the product needs.

## 2026-07-21 — Database + ORM: PostgreSQL + Drizzle

**Decision:** PostgreSQL as the database, Drizzle as the ORM/query layer for the NestJS backend.

**Why:** Player session/event data (connect/disconnect timestamps, server history) fits a relational model well. Drizzle gives a lightweight, SQL-first, type-safe query layer without the codegen step Prisma requires.

**Alternatives considered:**
- PostgreSQL + Prisma — stronger migration tooling and ecosystem, but adds a generated-client build step.
- PostgreSQL + TypeORM — closer to Nest's own docs/CLI conventions, but decorator-based ORM and weaker migration DX.
- SQLite (defer decision) — punts the real choice; rejected since the data model (sessions, history) was already clear enough to decide.

## 2026-07-21 — Monorepo tooling: pnpm workspaces + Turborepo

**Decision:** pnpm workspaces for package management, Turborepo for task running/caching.

**Why:** Standard, low-overhead combination for a NestJS monorepo; fast installs via pnpm's content-addressable store, task pipelining/caching via Turborepo as the number of packages grows.

**Alternatives considered:**
- npm workspaces only — simplest, but no task caching/pipelining.
- Nx — more powerful (generators, project graph) but heavier and more opinionated than needed at this stage.
- yarn workspaces + Turborepo — equivalent to the chosen option, just a different package manager.
