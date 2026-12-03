# gtv-overlay

The telemetry overlay tool from docs/BRIEF.md section 8. Phase 0 only scaffolds the package; phase 6 builds the commands (`inspect`, `sync`, `render`, `check`, `publish`, `process`, `tracks new`).

```sh
uv sync                       # install (./scripts/init.sh does this)
uv run gtv-overlay --version  # run the CLI
uv run pytest                 # tests; ./scripts/check.sh runs them with -m "not slow"
```

Tests that need ffmpeg or real footage are marked `slow`.
