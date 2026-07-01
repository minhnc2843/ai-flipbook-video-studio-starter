# Phase 2 — Project, Style and Character Library

## Objective

Implement the reusable production library: channels, style presets, optional character profiles and projects.

## Preconditions

- Phase 1 is `DONE`.
- Database migration and health checks are working.

## Allowed scope

1. Prisma models and migrations for `Channel`, `StylePreset`, `CharacterProfile`, `Project` and their relationships.
2. Domain validation and state-independent CRUD services in `packages/core`.
3. Vietnamese UI to create/list/edit/archive these entities.
4. Project setup flow with:
   - title;
   - channel;
   - selected style preset;
   - character mode: `NONE`, `SINGLE_HOST`, `REUSABLE_CHARACTER`;
   - optional selected character profile.
5. Character bible fields: visual description, clothing, traits, reference asset metadata, consistency notes; no image generation yet.
6. Style preset fields: visual description, palette intent, composition rules, motion vocabulary and negative-prompt guidance.
7. Tests for validation and key relationship rules.

## Forbidden scope

- No script, scene, frame pack, provider, TTS, FFmpeg or rendering work.
- No calls to external AI/image APIs.

## Acceptance criteria

- User can create a channel and attach multiple style presets.
- User can create reusable character profiles and choose not to use them on a project.
- User can create a project with a selected style and optional character mode.
- Invalid project references are rejected by server validation.
- Archive behavior does not silently delete projects/assets.
- UI text is Vietnamese.
- Tests, lint, typecheck and build pass.
- Memory and progress are updated.

## Completion boundary

A project has identity and creative defaults, but contains no generated script or scene yet. Next permitted action: Phase 3.
