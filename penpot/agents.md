# Penpot Documentation

Documents the structure of Penpot design files used by the Budget application.

## Directory structure

```text
penpot/
├── AGENTS.md
├── _index.md
├── exports/
│   └── frames/
│       └── budget/
│           └── <group>/<page>/<frame-name>.png
└── budget-material-ui-components/
    └── <component>.penpot.md
```

- `penpot/` holds page documents only for unreferenced reference pages (currently the remaining MUI pages catalogued in `_index.md`). Penpot metadata for Budget components and screens, and for referenced MUI and Toolpad pages, lives in the owning inventory document under `inventory/`.
- Do not create page documents for inventory components or screens. Their `Penpot Reference` section records the File ID, Page ID, and frame-ID table directly.
- Remaining page documents use `<page-name>.penpot.md` in kebab-case. Every Markdown file that describes Penpot frames must end with `.penpot.md`.
- `_index.md` is the catalogue of remaining documented reference files, pages, and IDs. Keep it updated when documents are added, renamed, or removed.
- `AGENTS.md` documents the conventions and `_index.md` is the catalogue; neither describes frames, so they do not use the `.penpot.md` suffix.

## Page file template

```markdown
# <Page Name>

- ID: `penpot.<provider>.<component>`
- File: <Penpot file name>
- File ID: `<file-id>`
- Page ID: `<page-id>`

## Overview

Describe what the page contains and its purpose within the design.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `<frame-id>` | `<frame-name>` | What the frame shows. |
```

- List every top-level frame (board) on the page.
- Declare the page document ID once, on the `- ID:` line directly below the heading.
- Reference each frame by its Penpot object ID.
- Include the frame name as it appears in Penpot.
- Describe what the frame shows in the context of the application.
- Do not include dimensions; component pages use the [standard viewport dimensions](../AGENTS.md#standard-viewport-dimensions).

## Rules and conventions

1. **One component per page.** Each Penpot page documents a single component. Viewport-variant frames (desktop, tablet, mobile) for that component live on the same page, not on separate pages.
2. **Kebab-case names.** File directories and page file names use kebab-case with the `.penpot.md` suffix (`accordion.penpot.md`, not `Accordion.md`). Every Markdown file describing Penpot frames must end with `.penpot.md`.
3. **Page document IDs.** Every `.penpot.md` file declares one unique ID in the format `penpot.<provider>.<component>` (for example `penpot.mui.accordion`). `<provider>` is the design library or file provider (`mui`); `<component>` is the kebab-case component name matching the filename. Declare the ID once in the page document itself.
4. **Link with IDs.** Any remaining links to `.penpot.md` files use the target page document's ID as the plain link text, never the page name or filename. Inventory component and screen documents do not link to page documents.
5. **Stable Penpot IDs.** Always record Penpot object IDs for files, pages, and frames in the owning inventory document's `Penpot Reference` section or the remaining reference page document.
6. **Reference from inventory files.** Component and screen inventory files have a `Penpot Reference` section containing `File ID` and `Page ID` bullets and a table mapping variants/states to frame IDs per viewport. Link each Budget frame ID to its exported PNG (see [Frame exports](#frame-exports)); imported MUI and Toolpad reference frames remain plain frame IDs.
7. **Do not duplicate frame content.** Page documents list and describe reference frames without replicating internal shape-level details. Inventory component and screen documents describe visual structure, variants, states, and behavior.
8. **Standard viewport dimensions.** All component pages use the [standard viewport dimensions](../AGENTS.md#standard-viewport-dimensions) defined in the root `AGENTS.md`. Do not record per-frame dimensions.

## File and page organization

### File placement

Each Penpot file has a defined scope; do not mix reference (library import) content with reconstructed application content. Add new pages to an existing file that matches their scope; do not create a new file without explicit authorization.

| File | Scope |
|---|---|
| Budget | Application-specific content: custom components, reconstructed screens, layouts, flows. |
| Budget Material UI Components | Imported MUI library content (reference only, not reconstructed). |
| Toolpad | Imported Toolpad content (reference only). |

Update [`_index.md`](./_index.md) whenever a file, page, or page rename occurs.

### Page-tree organization

Penpot 2.20.1 has no native page-tree nesting — the page list is flat. Simulate a tree using hierarchical naming with `/` as the separator, e.g. `Components/App Bar`.

Top-level prefixes group related pages within a file:

| Prefix | Contents |
|---|---|
| `Components/` | Application-component pages (e.g. `Components/App Bar`). |
| `Screens/` | Reconstructed screen pages. |
| `Layouts/` | Application-layout pages. |
| `Flows/` | User-flow pages. |

- Pages with no parent group use a plain name without `/` (e.g. `expense-taxonomy`).
- The same naming appears in the `Page` column of [`_index.md`](./_index.md) so the catalogue stays consistent with the file's page list.
- Agents must not rename, move, or delete existing pages without authorization.

## Frame exports

Every top-level frame on every page in the Budget file must have a committed PNG export, exported at 1× and frame-only (no surrounding canvas), stored at:

`penpot/exports/frames/budget/<group>/<page>/<frame-name>.png`

- `<group>` matches the page prefix in kebab-case: `components`, `screens`, `layouts`, or `flows`.
- `<page>` matches the kebab-case page name used in the owning inventory document's `Penpot Reference` section.
- `<frame-name>` is the kebab-case Penpot frame name. If two frames on a page map to the same filename, stop and report the collision instead of overwriting.
- Re-export and replace the PNG whenever the frame changes.
- Link each exported frame's ID in its owning component or screen inventory document to the PNG using a relative path.
- Imported reference files (`Budget Material UI Components`, `Toolpad`) are not exported.
- Raw `.penpot` file snapshots under `penpot/exports/` do not substitute for frame exports.

## Frame conventions

Each frame on a component page represents one viewport variant and is named `<stable-component-id>-<viewport>`, where `<viewport>` is one of `desktop`, `tablet`, `mobile` (per [`../AGENTS.md`](../AGENTS.md#standard-viewport-dimensions)).

- Use the standard viewport dimensions: 1440×900 desktop, 834×1112 tablet, 390×844 mobile. Do not record per-frame dimensions in the page doc.
- Frames on the same page are stacked at `x=0`, spaced vertically in a consistent order (desktop → tablet → mobile, top to bottom). Follow the existing vertical spacing of the target file (e.g. `y=0 / 1000 / 2200` in the Budget file) unless that file already uses a different rhythm.
- One component per page; viewport variants share the page, not separate pages.
