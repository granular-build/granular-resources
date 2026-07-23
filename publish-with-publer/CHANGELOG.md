# Changelog

- 2026-07-09 - v1.1.0: migrated to Resource lifecycle v2 (three-layer model). Instance state
  now lives in `granular-work/publish-with-publer/` (STATE.md / LOG.md / ASSETS.md); added the
  read-state-first continuity contract, a one-time setup that saves to STATE.md and skips on
  rerun, and a run seed that leads with reading state.
