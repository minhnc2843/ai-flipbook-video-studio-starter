# Phase 1 — Foundation

## Objective

Create the runnable local development foundation without implementing product features.

## Preconditions

- Owner explicitly says: `Build Phase 1 only`.
- Current status in `docs/PROGRESS.md` is `PENDING`.
- Node.js 24 LTS is available in Windows PowerShell.

## Allowed scope

1. Initialize a npm workspaces.
2. Create `apps/studio` as a TypeScript Next.js App Router application.
3. Create `apps/worker` as a TypeScript Node package with a safe `dev`/`check` placeholder.
4. Create `packages/core` and `packages/media` as TypeScript packages.
5. Configure strict TypeScript, linting, formatting, unit-test baseline and workspace scripts.
6. Configure Prisma with SQLite and create an initial minimal schema containing only a health-compatible metadata table or migration baseline.
7. Create a local health endpoint/page showing app, DB and storage availability without exposing system secrets.
8. Add `.env.example`, `.gitignore`, storage directory safeguards, and deterministic error handling baseline.
9. Add a short root setup section reflecting actual commands created.

## Forbidden scope

- No Channel, Project, Style, Character, Script, Scene, Frame, Provider or Render UI/domain implementation.
- No real AI API integration.
- No FFmpeg implementation.
- No Redis, Docker, Postgres, authentication, cloud deployment or cloud storage.

## Acceptance criteria

- `npm install` succeeds from repository root.
- `npm run dev` starts studio and worker in documented manner.
- Studio health route returns a safe success response when SQLite and storage are available.
- Prisma migration runs successfully on a new local machine after documented setup.
- Unit test command succeeds with at least one meaningful test.
- Lint/typecheck/format-check commands exist and pass.
- `.env`, `storage/` contents and generated database files are excluded from Git.
- `MEMORY.md` and `docs/PROGRESS.md` are updated only after all checks pass.

## Required verification commands

Codex must document and run the exact commands it creates, expected to include equivalents of:

```powershell
npm install
npm run db:migrate
npm run lint
npm run typecheck
npm test
npm run build
```

## Completion record

Set Phase 1 to `DONE` only when all acceptance criteria are verified. The next permitted action is Phase 2.
