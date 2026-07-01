# Architecture

## 1. Chosen approach

Use a **TypeScript modular monolith**, not a microservice system.

```text
Browser
  -> apps/studio (Next.js)
      -> SQLite / Prisma
      -> storage/ metadata and files
      -> create/read job records
  -> apps/worker (Node TypeScript)
      -> provider adapters (only when user triggers generation)
      -> FFmpeg / ffprobe
      -> storage/ generated assets, previews, final exports
```

This isolates long-running, failure-prone media work from HTTP requests while keeping setup small for a single Windows user.

## 2. Technology baseline

| Area            | Selection                     | Reason                                                    |
| --------------- | ----------------------------- | --------------------------------------------------------- |
| Language        | TypeScript                    | One type system across UI, APIs, jobs and media contracts |
| UI + local API  | Next.js App Router            | React UI plus route handlers in one app                   |
| Worker          | Node.js TypeScript            | Shares contracts and provider adapters with web app       |
| Runtime         | Node.js 24 LTS                | Stable runtime line for production/local development      |
| Database        | SQLite + Prisma               | Serverless local database with typed ORM                  |
| Queue           | SQLite job table + one worker | No Redis/Docker for a one-user MVP                        |
| Media           | FFmpeg + ffprobe              | Deterministic image/audio/video processing                |
| Package manager | npm workspaces                | Efficient workspace management and shared packages        |
| File storage    | Local filesystem              | Lowest complexity for private local app                   |

## 3. Boundaries

### `apps/studio`

- Next.js pages, components, server actions/route handlers.
- Reads/writes domain data.
- Creates jobs; never executes FFmpeg or provider generation synchronously.
- Displays previews, job state and review controls.

### `apps/worker`

- Claims queued jobs from SQLite.
- Calls a provider adapter only when a user-initiated job exists.
- Runs FFmpeg/ffprobe with argument arrays, captures safe diagnostics, updates job state.

### `packages/core`

- Zod schemas, TypeScript domain types, status transitions, provider capability contracts.
- No Next.js imports, no filesystem side effects, no provider SDK imports.

### `packages/media`

- Validated media path utilities.
- FFmpeg/ffprobe command builders and deterministic render specifications.
- No UI code and no direct database access.

## 4. Data ownership

| Entity           | Purpose                                                                              |
| ---------------- | ------------------------------------------------------------------------------------ |
| Channel          | Content identity, defaults and reusable library scope                                |
| StylePreset      | Visual language: art style, palette, camera/motion vocabulary, negative prompt rules |
| CharacterProfile | Optional reusable character bible and references                                     |
| Project          | One video production effort under a channel                                          |
| ScriptVersion    | Structured narration, hook and metadata generated/revised by user                    |
| Scene            | A logical part of the narration with review status                                   |
| FramePack        | Collection of still frames for one scene                                             |
| Frame            | One image asset plus prompt/revision/review metadata                                 |
| Asset            | A physical local file registered in DB                                               |
| ProviderProfile  | Provider configuration metadata; secret stored securely, never returned to client    |
| Job              | Durable generation/render task and failure state                                     |
| Render           | Final/exported composition record                                                    |

## 5. State machines

### Scene

`DRAFT -> READY_FOR_FRAMES -> IN_REVIEW -> LOCKED -> INCLUDED_IN_RENDER`

A locked scene can be unlocked intentionally, which creates an audit event. A render cannot include a scene that is not locked unless an explicit future override is implemented.

### Job

`QUEUED -> RUNNING -> SUCCEEDED | FAILED | CANCELLED`

A failed job has an error category: `AUTH`, `QUOTA_OR_LIMIT`, `PROVIDER`, `NETWORK`, `VALIDATION`, `MEDIA`, `UNKNOWN`.

### Provider status

`UNKNOWN | AVAILABLE | LIMITED | EXHAUSTED | INVALID_CREDENTIAL | DISABLED`

No “remaining token count” is displayed unless a provider exposes a reliable, documented figure.

## 6. Storage layout (created in later phases)

```text
storage/
├─ originals/
├─ generated/
│  └─ {projectId}/{sceneId}/
├─ previews/
├─ renders/
├─ temp/
└─ logs/
```

All paths are generated by server code and validated to remain under `storage/`.
