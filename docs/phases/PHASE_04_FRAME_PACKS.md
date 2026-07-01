# Phase 4 — Frame Packs, Review and Scene Locking

## Objective

Build the visual review workflow with local/mock assets before connecting paid providers.

## Preconditions

- Phase 3 is `DONE`.
- A scene can be marked `READY_FOR_FRAMES`.

## Allowed scope

1. Database/domain models for `Asset`, `FramePack`, `Frame` and review metadata.
2. Storage service constrained to `storage/` with content-type/size validation.
3. Scene frame-plan editor:
   - number of frames;
   - prompt base;
   - frame-specific delta prompt;
   - intended camera/motion instruction;
   - continuity note.
4. Local mock image assets or safe fixture generator; no provider/network call.
5. Preview grid and lightweight flipbook preview in browser.
6. Frame-level actions: approve, reject, replace fixture, edit prompt, reorder.
7. Scene-level actions: submit for review, lock, unlock with audit note.
8. Motion templates metadata only: pan, zoom, drift, hold, cut, parallax-ready.

## Forbidden scope

- No real image/video provider integration.
- No paid automatic generation.
- No final FFmpeg render.

## Acceptance criteria

- A ready scene can receive one frame pack containing multiple frames.
- User can inspect and approve/reject individual frames.
- Scene lock is prevented while required frames are rejected/missing.
- Locked scenes cannot be silently edited; unlock requires an intentional action and audit note.
- Preview works from local assets.
- Path traversal and unsupported asset upload are rejected.
- Tests/checks pass; memory/progress updated.

## Completion boundary

The app has a complete human review model but uses local fixtures. Next permitted action: Phase 5.
