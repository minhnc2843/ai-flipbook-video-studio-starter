# Phase 6 — Local Render Pipeline

## Objective

Render a deterministic vertical MP4 from locked scenes using FFmpeg.

## Preconditions

- Phase 5 is `DONE`.
- `ffmpeg -version` and `ffprobe -version` work in Windows PowerShell.
- At least one project contains locked scenes with valid local image assets.

## Allowed scope

1. Render specification domain model:
   - output 1080x1920, 9:16;
   - ordered locked scenes;
   - frame timing;
   - motion template;
   - narration track/subtitles placeholders;
   - background music placeholder;
   - codec/preset choices.
2. Media command builders in `packages/media` using argument arrays.
3. Worker render jobs, progress persistence, cancellation and safe log paths.
4. FFmpeg pipeline for:
   - image normalization/crop;
   - frame sequence/hold timing;
   - basic pan/zoom/drift limited animation;
   - scene transitions;
   - audio mix when local sample audio exists;
   - MP4 output.
5. ffprobe validation of output duration, dimensions and stream presence.
6. Render preview/download UI for local app.
7. A fixture project and deterministic smoke render test.

## Forbidden scope

- No complex NLE timeline editor.
- No full AI voice/music selection UX beyond local fixture plumbing unless needed to validate pipeline.
- No cloud render farm.
- No provider auto-generation.

## Acceptance criteria

- A fixture project with locked frames renders an MP4 under `storage/renders/`.
- Output is 1080x1920 and has expected approximate duration.
- Render job does not block HTTP request handling.
- Missing FFmpeg, invalid image, disk failure and filter failure produce clear categorized errors.
- Partial/temp output is cleaned safely after failed/cancelled job.
- `ffprobe` validates final output before job is marked success.
- Tests/checks pass; memory/progress updated.

## Completion boundary

MVP can produce a basic final video. Next permitted action: Phase 7.
