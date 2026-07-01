# Phase 5 — API Provider Manager and Generation Adapters

## Objective

Make providers configurable, replaceable and safely observable. Integrate only a minimal first provider path after contracts and failure handling are verified.

## Preconditions

- Phase 4 is `DONE`.
- Frame pack review flow works with local fixtures.

## Allowed scope

1. Provider domain contracts in `packages/core`:
   - text analysis;
   - image generation;
   - optional future video/TTS capability declarations;
   - normalized result/error objects;
   - cancellation support where provider supports it.
2. Provider profiles and model profiles in DB/UI.
3. Secure credential storage design:
   - master encryption key in `.env`;
   - encrypted secret at rest in SQLite;
   - secret never returned to browser after save.
4. Configurable default and ordered fallback by capability.
5. Job creation from explicit user action only.
6. Worker execution, retry policy and error categorization.
7. Provider health/status panel with observed state: `UNKNOWN`, `AVAILABLE`, `LIMITED`, `EXHAUSTED`, `INVALID_CREDENTIAL`, `DISABLED`.
8. First actual adapter may be Gemini, subject to owner-provided credential and current official API requirements. A mock adapter remains available.
9. Explicit user-facing warning before any paid generation job is submitted.

## Forbidden scope

- No automatic provider switching that starts a paid job without confirmation.
- No claiming exact quota unless the provider actually returns a documented value.
- No bulk generation for every scene.
- No final render changes beyond job contract needs.

## Acceptance criteria

- User can add/disable/edit provider metadata without exposing a saved secret.
- User can choose provider/model per capability and configure fallback order.
- A mock adapter completes an image-generation-shaped job and creates a reviewed local asset path.
- Real adapter failures map to safe categories and are visible in Vietnamese.
- `EXHAUSTED`/limit-like responses tell the user to choose or re-enable another provider; no hidden retry loop burns quota.
- Generation is possible only from a deliberate action for the selected scene/frame pack.
- Tests/checks pass; memory/progress updated.

## Completion boundary

The app can request controlled generation but cannot export final video yet. Next permitted action: Phase 6.
