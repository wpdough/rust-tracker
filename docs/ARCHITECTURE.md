# Architectural Decisions

Running log of notable technical decisions for rust-tracker. Newest entries at the top. Each entry: what was decided, why, and what alternatives were considered.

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
