# Penpot Documentation

Documents the structure of Penpot design files used by the Budget application.

## Directory structure

```text
penpot/
├── agents.md
├── _index.md
└── <file-name>/
    └── <page-name>.penpot.md
```

- One directory per Penpot file, named in kebab-case after the file name.
- One Markdown file per page within the file directory, named `<page-name>.penpot.md` (kebab-case page name with the `.penpot.md` suffix). Every Markdown file that describes Penpot frames must end with `.penpot.md`.
- `_index.md` is the catalogue of all documented files, pages, and IDs. Read it first and open only the page documents you need. Keep it updated when pages are added, renamed, or removed.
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
2. **Kebab-case names.** File directories and page file names use kebab-case with the `.penpot.md` suffix (`dashboard-layout.penpot.md`, not `Dashboard Layout.md`). Every Markdown file describing Penpot frames must end with `.penpot.md`.
3. **Page document IDs.** Every `.penpot.md` file declares one unique ID in the format `penpot.<provider>.<component>` (for example `penpot.mui.app-bar`, `penpot.toolpad.dashboard-layout`). `<provider>` is the design library or file provider (`mui`, `toolpad`); `<component>` is the kebab-case component name matching the filename. Declare the ID once in the page document itself.
4. **Link with IDs.** All links to `.penpot.md` files use the target page document's ID as the plain link text, never the page name or filename, for example [penpot.mui.app-bar](budget-material-ui-components/app-bar.penpot.md#app-bar). Link to the page document, optionally with its main heading anchor.
5. **Stable Penpot IDs.** Always record Penpot object IDs for files, pages, and frames. These are the authoritative references used by component inventory documents.
6. **Reference from component files.** Component inventory files (`*.component.md`) have a `Penpot Reference` section that contains only `Penpot reference file: <link>`, where `<link>` points to the page documentation file and uses the page document ID as link text.
7. **Do not duplicate frame content.** The page file lists and describes frames; it does not replicate internal shape-level details. Component inventory documents describe visual structure and behavior.
8. **Standard viewport dimensions.** All component pages use the [standard viewport dimensions](../AGENTS.md#standard-viewport-dimensions) defined in the root `AGENTS.md`. Do not record per-frame dimensions.
