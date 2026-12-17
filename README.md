# Budget design repository

Versioned design artifacts for the Budget application (React + MUI).

Penpot (`design.penpot.app`) is the **authoring source** for UX designs. This repository holds the **Git-managed exports and metadata** that follow Penpot into version control:

- `manifest.json` — the authoritative screen ↔ route ↔ design ↔ test registry.
- `system/tokens/` — design tokens (colour, spacing, typography, radius, breakpoints).
- `system/components/` — component inventory mapping Penpot components to MUI components.
- `screens/<screen-id>/` — per-screen design specification (states, responsive rules, interactions, a11y notes).
- `flows/` — user flow specifications.
- `exports/approved/` and `exports/proposed/` — Penpot frame exports (PNG, frame-only, no browser chrome).
- `reviews/` — deviation and visual-discrepancy reports.
- `tools/` — validation, token generation and design-to-screen comparison tooling.

## Directory structure

```
budget-design/
├── README.md                      # this file
├── conventions.md                 # Penpot project/page/component/token naming rules
├── manifest.json                  # screen ↔ route ↔ design ↔ test registry (validated)
├── schema/design-manifest.schema.json
├── system/
│   ├── tokens/design-tokens.json  # canonical design tokens (reviewed as a diff)
│   └── components/inventory.md    # Penpot component → MUI component mapping
├── screens/<screen-id>/screen.md  # per-screen design specification
├── flows/<flow-id>.md             # user flow specification
├── exports/
│   ├── approved/<screen-id>/<screen-id>-<viewport>.png   # approved Penpot frame exports
│   └── proposed/<screen-id>/<screen-id>-<viewport>.png   # pending design changes
├── reviews/
│   ├── deviations/<id>.md         # implementation deviations + approval
│   └── visual/<id>.md             # visual discrepancy reports
├── RELEASES.md                    # design version ↔ app release ↔ git commit
├── tools/
│   ├── validate-manifest.mjs      # manifest + cross-file validation
│   ├── generate-tokens.mjs        # tokens JSON → typed TS module (budget-frontend)
│   └── compare-design-to-screen.mjs # design export vs browser screenshot report
├── tests/                         # Node unit tests for tools/
└── .gitignore
```

## How to use this repository

1. **Create or modify a design in Penpot.** Follow `conventions.md` for project, page, component and token naming.
2. **Export approved frames** to `exports/approved/<screen-id>/<screen-id>-<viewport>.png` (desktop, tablet, mobile).
3. **Update `manifest.json`** — register the screen, its route, its design reference and its E2E test files.
4. **Run validation** — `node tools/validate-manifest.mjs` must pass before committing.
5. **Propose changes** — put exports in `exports/proposed/` and open a pull request. Do **not** overwrite files under `exports/approved/` silently.

## Safety rules

- Approved designs must **not** be silently overwritten by AI agents. Promoting a design to `APPROVED` requires explicit human approval.
- Design changes are reviewable through Git diffs — never edit `exports/approved/` directly in the working tree without a corresponding PR.
- Secrets (Penpot access tokens, MCP credentials) never go in this repository. Use environment variables.
