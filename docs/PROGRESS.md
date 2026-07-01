# Progress Register

| Phase                  | Status  | Start condition      | Completion proof                                            | Notes                                   |
| ---------------------- | ------- | -------------------- | ----------------------------------------------------------- | --------------------------------------- |
| 1. Foundation          | DONE    | Owner says `Build Phase 1` | All 8 checks pass: install, db:generate, db:migrate, lint, typecheck, test (13 pass), build, format:check | No product features yet                 |
| 2. Project Library     | PENDING | Phase 1 DONE         | CRUD workflows and domain tests pass                        | Channel/style/character library         |
| 3. Script & Scenes     | PENDING | Phase 2 DONE         | Script/scene draft and approval tests pass                  | No image generation yet                 |
| 4. Frame Packs         | PENDING | Phase 3 DONE         | Preview/review/lock flow works using local mock assets       | Provider calls deferred                 |
| 5. Provider Manager    | PENDING | Phase 4 DONE         | Provider configuration, adapter contracts and safe failure states work | Integrations are opt-in                 |
| 6. Render Pipeline     | PENDING | Phase 5 DONE         | Deterministic local sample MP4 renders and validates         | FFmpeg required                         |
| 7. Quality & Release   | PENDING | Phase 6 DONE         | Regression suite, recovery and operator docs complete        | No SaaS expansion                       |

## Rule

Only one row may be `IN_PROGRESS`. A later phase cannot start until the row above is `DONE`.
