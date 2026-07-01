# Codex Workflow and Token Discipline

## Normal command

Open Codex at the repository root and send exactly this pattern:

```text
Build Phase N only. First read AGENTS.md, MEMORY.md, docs/PROGRESS.md, docs/ARCHITECTURE.md, and docs/phases/PHASE_0N_*.md. Do not begin another phase. Implement only the acceptance criteria, run the listed checks, then update MEMORY.md and docs/PROGRESS.md.
```

Examples:

```text
Build Phase 1 only.
```

```text
Continue Phase 4 only. Do not add provider integrations.
```

```text
Review the current Phase 3 implementation against docs/phases/PHASE_03_SCRIPT_AND_SCENES.md only. Do not edit files.
```

## Token-saving rules for the owner

- Start a new Codex task per phase; do not attach unrelated history.
- Ask for one narrow result: implement, review, test, or fix—not all at once.
- Keep `MEMORY.md` under roughly 250 lines. Long rationale belongs in `docs/`.
- Do not ask Codex to reread generated files, lockfiles, `node_modules`, `storage/`, screenshots or build folders unless a bug points there.
- For a bug, include the exact command, terminal output and only relevant source files.
- Do not request “improve everything”, “refactor all”, or “make production ready” mid-phase.
- Require a concise final report. It prevents large repetitive explanations.

## Safe recovery prompt

```text
Do not change code yet. Read AGENTS.md, MEMORY.md, docs/PROGRESS.md and the current phase document. Compare them with the repository and report: current phase, completed acceptance criteria, missing criteria, relevant files and the smallest next action.
```

## Required memory update template

At the end of each phase, Codex must update:

```markdown
## Phase N result

- Status: DONE | BLOCKED
- Completed:
- Tests/checks:
- Important decisions:
- Known limitations:
- Next permitted action:
```
