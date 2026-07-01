# Phase 3 — Script and Scene Planning

## Objective

Implement the controlled pre-production workflow: idea/content input, structured script versions and scene plans. The design must be ready for an LLM adapter, but real provider calls are not required yet.

## Preconditions

- Phase 2 is `DONE`.

## Allowed scope

1. Database/domain models for `ScriptVersion` and `Scene`.
2. Vietnamese UI to enter an idea, supplied content, target duration, tone and narration preferences.
3. Zod schemas for structured script response:
   - hook;
   - narration segments;
   - estimated duration;
   - scene outline;
   - per-scene visual goal;
   - proposed number of frames;
   - suggested overlay text;
   - continuity notes.
4. A deterministic local mock script planner so the workflow can be tested without paid API credentials.
5. Manual editing/reordering of scenes.
6. Scene status transitions: `DRAFT -> READY_FOR_FRAMES -> IN_REVIEW -> LOCKED` with proper guard rules.
7. Explicit action that marks a scene ready for frames; no automatic image creation.

## Forbidden scope

- No external Gemini/GPT/Wan/provider request.
- No image generation or frame packs.
- No audio generation or rendering.

## Acceptance criteria

- A user can create a script from Vietnamese input using the local planner.
- The script produces ordered scenes with narration and visual instructions.
- User can revise the script and scene details before any generation job exists.
- User can mark only a valid scene as `READY_FOR_FRAMES`.
- A project retains script version history; edits do not overwrite audit-relevant content invisibly.
- Unit tests cover schema validation and invalid state transitions.
- Checks pass; memory/progress updated.

## Completion boundary

The app can plan a video but cannot create or render visual assets. Next permitted action: Phase 4.
