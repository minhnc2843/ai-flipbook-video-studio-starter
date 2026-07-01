# Codex Operating Contract

## Mission

Build AI Flipbook Video Studio as a Windows-first, single-user, local-first application. The product creates Vietnamese vertical 9:16 knowledge videos from reviewed image frame packs, not uncontrolled bulk video generation.

## Mandatory read order on every task

1. `MEMORY.md`
2. `docs/PROGRESS.md`
3. `docs/ARCHITECTURE.md`
4. the explicitly requested file in `docs/phases/`
5. relevant source files only after the documents above

## Phase gate — non-negotiable

- Implement **only** the requested phase.
- Never begin a later phase, even if its work seems small or convenient.
- Do not add future integrations as placeholders unless the current phase explicitly requires a contract/interface.
- Before editing, state the current phase, allowed scope and acceptance criteria in one concise paragraph.
- After implementation, run the phase tests/checks, report exact results, then update `MEMORY.md` and `docs/PROGRESS.md`.
- If an acceptance criterion cannot be verified, mark phase `BLOCKED`, explain the concrete blocker, and do not claim completion.

## Engineering rules

- Use TypeScript with strict typing. Avoid `any`; use Zod schemas for runtime validation at boundaries.
- Keep a modular monolith: `apps/studio`, `apps/worker`, `packages/core`, `packages/media`.
- Do not introduce Docker, Redis, Postgres, microservices, SaaS auth, cloud storage or background hosting in Phases 1–7 unless the phase document explicitly changes this decision.
- Render work belongs to `apps/worker`; Next.js requests only create/read jobs and must not block while rendering.
- Use FFmpeg via explicit, logged command builders. Do not concatenate shell strings from user input.
- File paths must be validated and constrained under `storage/`.
- Secrets must come from environment variables or encrypted local credential storage. Never print secrets, store them in source, commit them, or show them in UI.
- API provider quotas are not assumed. Record provider status from documented capability or actual response only.
- All visible product text is Vietnamese; source-code identifiers and technical logs are English.

## Product rules

- A project is created under a channel.
- A project can select a style and optionally select a reusable character profile.
- Each scene is approved independently before it may be marked locked.
- A frame pack belongs to one scene and can contain multiple generated/reviewed frames.
- Do not automatically call paid generation endpoints after script generation.
- Default provider preference is configurable. Gemini is the initial default, never a hard dependency.

## Token and context discipline

- Read the smallest relevant files; do not scan the entire repository without need.
- Preserve existing conventions. Do not refactor unrelated files.
- Prefer small, reviewable commits/changes per phase.
- Keep `MEMORY.md` compact: decisions, state, blockers, exact next action. Move long details to `docs/`.
- Do not paste large generated assets, base64 data, lockfiles, or command output into chat unless diagnosing a specific error.

## Completion format

At the end of a task, report:

1. Files changed.
2. What was implemented in the requested phase.
3. Commands/tests run and results.
4. What was explicitly not implemented because it belongs to a later phase.
5. Updated phase status and the exact next permitted action.
