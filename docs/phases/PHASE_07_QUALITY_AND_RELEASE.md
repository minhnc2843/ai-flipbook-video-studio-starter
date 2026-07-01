# Phase 7 — Quality, Recovery and Local Release

## Objective

Harden the personal production tool so it can be used repeatedly without losing projects, assets or control over paid API usage.

## Preconditions

- Phase 6 is `DONE`.

## Allowed scope

1. End-to-end test for fixture workflow:
   `create channel/project -> plan script -> frame pack -> approve/lock -> render -> validate MP4`.
2. Recovery behavior for interrupted jobs and app restart.
3. Backup/export/import plan for SQLite metadata and project assets.
4. Structured safe logs, health summary and job history.
5. Accessible Vietnamese error states and empty states.
6. Project cleanup/archive and storage usage warnings.
7. Basic performance checks for preview and render job concurrency (one worker).
8. Operator guide: local setup, backup, update, provider key rotation, FFmpeg diagnosis, project recovery.
9. Security review: secret masking, path validation, upload validation, retention cleanup.

## Forbidden scope

- Multi-user accounts, collaboration, billing, public SaaS, mobile apps, cloud deployment and render farms.
- New major features outside the MVP workflow.

## Acceptance criteria

- Fresh-machine setup is documented and repeatable.
- A backed-up fixture project can be restored successfully.
- Interrupted job is marked/recovered safely on restart according to documented policy.
- No API secret is visible in UI, logs or backup export by default.
- Full fixture E2E flow passes.
- Operator guide and release checklist are complete.
- All phases marked `DONE`; memory/progress updated.

## Completion boundary

The MVP is complete for private local use. Any new feature must start as a new numbered phase with a new scope document.
