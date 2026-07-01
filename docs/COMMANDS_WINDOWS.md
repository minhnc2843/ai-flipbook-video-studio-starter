# Windows Setup Commands

> Do not run these until Phase 1 is explicitly requested. They are included so the execution location is clear.

## Required software

1. Node.js 24 LTS.
2. Git for Windows.
3. FFmpeg and ffprobe added to `PATH` by Phase 6.
4. Codex desktop app or Codex CLI.

## PowerShell location

Open **Windows PowerShell** or the integrated terminal in VS Code. Work from the parent folder where you keep projects, for example:

```powershell
cd C:\laragon\www
mkdir ai-flipbook-video-studio
cd ai-flipbook-video-studio
```

If this repository was extracted elsewhere, replace the path with its actual folder.

## Verify runtime (Phase 1)

```powershell
node --version
npm --version
corepack --version
```

## Verify FFmpeg later (Phase 6)

```powershell
ffmpeg -version
ffprobe -version
```

## Git safety

Before any phase implementation:

```powershell
git status
git add .
git commit -m "docs: add project bootstrap"
```

Do not commit `.env`, `storage/`, generated videos, API keys, or any credential export.
