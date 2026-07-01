# Project Memory

> Keep this file concise. It is the operational memory for Codex and the owner. Update it at the end of every completed or blocked phase.

## Product identity

- **Name:** AI Flipbook Video Studio.
- **Audience:** one owner, internal/local application.
- **Output:** Vietnamese vertical knowledge short videos, 9:16.
- **Visual method:** reviewed image frame packs + limited animation / flipbook motion; not full video generation by default.

## Non-negotiable workflow

`idea/content -> AI analysis -> script -> scene plan -> select one scene -> create/review frame pack -> lock scene -> next scene -> voice/subtitle/music -> render`

No bulk generation of all scenes by default. Paid generation always requires explicit user action at scene/frame level.

## Core product options

- Multiple style presets per channel/project.
- Characters are optional per project.
- Reusable character library supports rotating prior characters across channels.
- No-character mode is valid for news, facts and illustration-first channels.
- Provider system supports default/fallback selection. Gemini is the intended initial default, but no provider/model name is hardcoded in domain logic.

## Architecture decisions

- TypeScript everywhere.
- npm workspaces modular monolith.
- Next.js App Router: UI and lightweight HTTP handlers.
- Node worker: generation/render jobs.
- SQLite + Prisma; one local worker, DB-backed jobs, no Redis/Docker.
- FFmpeg + ffprobe for production rendering.
- Local `storage/` for assets and output; never commit.

## Current state

- **Phase 1: DONE** — Foundation fully implemented and verified.
- Phase 2–7: `PENDING`.
- Workspace structure: `apps/studio` (Next.js 15), `apps/worker` (Node TS), `packages/core` (Zod schemas), `packages/media` (storage path utils).
- Database: SQLite via Prisma with `SystemMeta` table, migration `20260701091151_init` applied.
- Health endpoint: `GET /api/health` returns DB and storage status.
- Tests: 13 passing (2 files — health schema + storage path validation).
- All checks pass: `lint`, `typecheck`, `test`, `build`, `format:check`, `db:generate`, `db:migrate`.

## Known constraints

- Primary environment: Windows. Commands in docs target PowerShell.
- Keep setup simple and local-first.
- Do not require Linux, Docker or a hosted database for MVP.
- API availability/quota differs by provider; UI must report observed status, not invent precise remaining quota.

## Next permitted action

Run **Phase 2 only** after the owner explicitly requests it.
