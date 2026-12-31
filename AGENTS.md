# Repository Instructions

## Purpose

This repository contains documentation and tooling for understanding the existing Budget application, maintaining approved UX designs, and verifying implementation against those designs.

## Directory responsibilities

- `inventory/`: observed current application state.
- `specification/`: approved UX design and behavior.
- `verification/`: verification methodology, tooling, and local reports.
- `tools/`: independent helper tools for maintaining design artifacts. In particular, `tools/inventory-capture/` seeds realistic data into a running local stack and refreshes the 138 inventory screenshots (46 states across 3 viewports); see its `README.md` before running it.

## Penpot Project References

Penpot team, project, file IDs, and conventions: [`penpot-references.md`](./penpot-references.md)

## Standard viewport dimensions

All Penpot component pages use the same standard viewport dimensions, derived from MUI's default breakpoints. Do not record per-frame dimensions in any document.

| Breakpoint | Width | Viewport name |
|---|---|---|
| xs | 0 (mobile, no fixed minimum) | mobile |
| sm | 600 | tablet |
| md | 900 | desktop |
| lg | 1200 | desktop |
| xl | 1536 | desktop |

### Viewport names

Throughout the project, three viewport names are used as shorthand for breakpoint ranges:

- **mobile** — breakpoint `xs` (0–599px). The smallest viewport. Navigation is provided as an overlay opened from the app bar toggle; no persistent sidebar.
- **tablet** — breakpoint `sm` (600–899px). A medium-width viewport. The navigation sidebar collapses to an icon-only rail.
- **desktop** — breakpoints `md`, `lg`, and `xl` (≥900px). The largest viewports. The navigation sidebar is fully expanded.

Penpot page files, specification screen files, layout specifications, and inventory component documents use these three viewport names (e.g., `dashboardLayout-desktop`, `bank-accounts-list-mobile`, `--viewport desktop` in verification commands) to refer to designs and behavior at the corresponding breakpoint ranges.

Representative frame widths used in existing Penpot designs: 390 (mobile), 834 (tablet), 1440 (desktop). These fall within their respective breakpoint ranges but are not themselves breakpoints.

## Cross-directory rules

1. Keep inventory and specification separate. Do not copy visual specification details into inventory or implementation observations into approved specifications.
2. Specification describes only approved design decisions.
3. Verification must not automatically modify Penpot designs or specification documents.
4. Penpot editing and Markdown specification maintenance are separate tasks.
5. An accepted deviation does not itself change the approved design. It triggers a separate Penpot update task and a separate Markdown specification update task.
6. Do not maintain a permanent deviations registry. Preserve history through Git.
7. Do not modify application source code from this repository unless explicitly requested.

## Stable IDs and references

Use stable IDs independent of URL routes, React component names, source filenames, and Penpot-generated object IDs.

All IDs must use lowercase kebab-case segments separated by dots (for example `app.flow.expense-taxonomy.create-group`, `layout.master-detail`, `mui.component.text-field`). Do not use uppercase letters, underscores, spaces, or other casing styles in IDs.

Examples:

- `accounts.list`
- `accounts.table`
- `app.component.sidebar`
- `layout.main`
- `app.flow.expense-taxonomy.create-group`

Declare an ID exactly once, in its owning document. References link the ID itself to the owning document and its main heading, for example:

[`accounts.list`](../screens/accounts/list.screen.md#accounts-list)

Use relative Markdown links and standard heading anchors. Do not use HTML anchors.

## Naming and authoring

- Use lowercase kebab-case filenames and IDs.
- The filename corresponds to the final segment of the stable ID.
- Use concise Markdown, descriptive headings, and tables where they improve clarity.
- Do not invent application behavior, design decisions, Penpot IDs, measurements, or tokens.
- Mark unavailable information as unknown or not verified.
- Keep directory-specific instructions in each directory's `AGENTS.md`.

## Autonomy

Agents may create, edit, rename, and reorganize documentation within the relevant directory according to its local instructions. Do not modify other directories without the task authorizing that work.
