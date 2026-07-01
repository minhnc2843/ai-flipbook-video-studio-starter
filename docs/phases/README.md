# Phase Map

| Phase | Name              | What becomes usable                                             | Explicitly excluded                 |
| ----- | ----------------- | --------------------------------------------------------------- | ----------------------------------- |
| 1     | Foundation        | Runnable local workspace, DB, health check, test baseline       | No product workflow/UI beyond shell |
| 2     | Project Library   | Channels, styles, character profiles, projects                  | No AI calls, no scripts/scenes      |
| 3     | Script & Scenes   | Manual/AI-ready script versions, scene plan, scene review state | No image/frame generation           |
| 4     | Frame Packs       | Local mock frame pack, previews, scene-level review/lock        | No real external provider call      |
| 5     | Provider Manager  | Secure provider configuration and swappable adapters            | No automatic bulk generation        |
| 6     | Render Pipeline   | Local deterministic MP4 render from locked assets               | No full editor/timeline product     |
| 7     | Quality & Release | Recovery, observability, regression coverage, operator guide    | No multi-user SaaS expansion        |

**Hard rule:** Do not start the next document until its predecessor is `DONE` in `docs/PROGRESS.md`.
