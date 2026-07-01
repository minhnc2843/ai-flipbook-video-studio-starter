# Architecture Decision Records

## ADR-001 — TypeScript instead of a Python split stack

**Decision:** Use TypeScript for web, API orchestration and worker. Use FFmpeg as the media engine.

**Why:** The product is workflow/UI-heavy and integrates multiple JSON APIs. TypeScript avoids duplicated contracts across frontend and backend. FFmpeg is the actual image/audio/video processor, so introducing Python/MoviePy in MVP would add a second runtime without a corresponding product advantage.

**Rejected for MVP:** Python backend + React frontend; full desktop Electron app; pure browser rendering.

## ADR-002 — Modular monolith, no Docker

**Decision:** One repository with Next.js and one Node worker process; SQLite job table; local storage.

**Why:** One user, Windows-first environment, simple operational requirements.

**Migration path:** PostgreSQL and a durable external queue may be added only if multi-user or parallel worker requirements become real.

## ADR-003 — Scene-first approval

**Decision:** Generate/review one scene frame pack at a time by default.

**Why:** Reduces cost, prevents large batches of wrong assets, preserves human control and continuity.

## ADR-004 — Provider adapters rather than direct SDK use in UI/domain

**Decision:** Each external model/provider is behind a provider adapter contract.

**Why:** Models, quotas and SDKs change. The app must switch defaults/fallbacks without changing project/scene logic.

## ADR-005 — FFmpeg for final render

**Decision:** Use FFmpeg/ffprobe for deterministic final MP4 output.

**Why:** It is purpose-built for media conversion and filters, supports a local CLI workflow, and keeps final output separate from browser preview logic.
