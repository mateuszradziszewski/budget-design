# Design releases

Association of design versions with application releases and Git commits.

| Design version | Date | Screen(s) | State | App release | Git commit (design repo) | Notes |
|---|---|---|---|---|---|---|
| 1.0.0 | 2026-12-16 | all | DRAFT | — | initial | Initial structure; no Penpot designs exported yet. |

## How to record a release

1. Approve design changes in Penpot and export frames to `exports/approved/`.
2. Update `manifest.json` screen states to `APPROVED` with `approvedBy` / `approvedAt`.
3. Tag the design repository, for example `design/v1.0.0`.
4. Add a row here linking the design tag to the application release tag and commit SHA.

The design version is independent of the application version; a single application release
may reference multiple design versions (one per screen).
