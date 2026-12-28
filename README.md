# Budget UX Design Repository

This repository documents the existing Budget application, maintains its approved UX design, and provides tooling to verify implementation conformance.

## Repository areas

| Directory | Purpose |
|---|---|
| `inventory/` | Describes what currently exists in the application. |
| `specification/` | Describes only the approved UX design. |
| `verification/` | Defines and runs checks against the approved design. |
| `tools/` | Independent helper tools for maintaining design artifacts, including `inventory-capture` for refreshing seeded inventory screenshots. |

## Working principles

- Inventory describes observed implementation; specification describes the approved target.
- Stable UX IDs connect related documentation without depending on routes or source filenames.
- Penpot editing and Markdown specification maintenance are separate tasks.
- Verification never silently changes Penpot designs or approved specifications.
- Accepted design deviations must be incorporated into the approved Penpot design and then documented in a separate specification update.
- See the root `AGENTS.md` and the directory-specific instruction files before making changes.
