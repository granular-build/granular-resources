# Changelog

- 2026-07-09 - v1.1.0: migrated to Resource lifecycle v2 (three-layer model). Instance state
  now lives in `granular-work/live-dashboard/` (STATE.md / LOG.md / ASSETS.md); added the
  read-state-first continuity contract, a user-owned default output folder (`dashboard/`), and a
  Record-it step. The metrics/data-source config now persists in STATE.md instead of being
  re-asked each run.
