# Inventory Documentation Instructions

## Purpose

`inventory/` documents the existing Budget application as implemented. Record observed facts, not proposed UX changes or future requirements.

## Structure

```text
inventory/
├── AGENTS.md          # This file: inventory documentation instructions
├── templates/         # Document templates for creating new inventory documents
├── application/       # Custom application screens, domain-specific components, layouts, flows, and navigation
└── design_system/     # Design tokens, primitives, patterns, domain-agnostic reusable components, and third-party component documentation
```

### Templates directory

```text
templates/
├── navigation.md
├── layout.md
├── screen.md
├── component.md
└── flow.md
```

Read only the template you need before creating or updating a document. Include only applicable sections.

### Application directory

```text
application/
├── navigation.md
├── layouts/
│   └── <layout>.layout.md
├── screens/
│   ├── _index.md
│   └── <area>/
│       └── <screen>/
│           ├── <screen>.screen.md
│           ├── screenshots/
│           │   ├── <screen>.screenshot-desktop.png
│           │   ├── <screen>.screenshot-tablet.png
│           │   └── <screen>.screenshot-mobile.png
│           └── penpot-exports/
│               └── <board-id>.penpot.png
├── components/
│   ├── _index.md
│   └── <component>/
│       ├── <component>.component.md
│       ├── screenshots/
│       │   ├── <component>.screenshot-desktop.png
│       │   ├── <component>.screenshot-tablet.png
│       │   └── <component>.screenshot-mobile.png
│       └── penpot-exports/
│           └── <board-id>.penpot.png
└── flows/
    ├── _index.md
    └── <area>/
        └── <flow>.flow.md
```

- `navigation.md` — Overview, primary, secondary, and contextual navigation, and navigation behavior and screen mapping. Do not maintain a manually curated URL-to-screen mapping; routes are implementation metadata discovered from application routing configuration.
- `layouts/` — Reusable application shells and content layouts observed in the implementation.
- `screens/` — One Markdown file per full-page screen. Dialogs, drawers, and transient states are documented in relevant flows or component contexts, not as separate screens.
  - List only components that are NOT already referenced in the screen's layout file. The layout documents its own components; screens document only screen-specific components.
  - Store screenshots in the screen document's `screenshots/` subdirectory and link them with normal Markdown links. Follow the link format shown in the `Screenshots` section of `templates/screen.md`. Never embed them with `![...](...)`, so agents do not pull images into context automatically. Open a screenshot only when visual inspection is the task.
- `components/` — UX-relevant domain-specific application components: components tied to a particular business domain (wallets, accounts, expense taxonomy) rather than reusable across the application.
- `flows/` — One document per significant user journey. Document the successful path and meaningful alternatives such as validation errors, cancellation, permission restrictions, and user-visible failures. Avoid low-level technical failure details.
  - Every flow has a `Form Input Values` section containing only exact values entered, selected, toggled, or changed through form or editor controls, including validation inputs. Do not include displayed values, messages, labels, ordering, or expected outputs in this section; describe those in the flow steps or alternative paths. Write "None." when the flow requires no form inputs. Values must be specific and reproducible for testing and verification; extract them from E2E test factories when available.

#### Screen states

A screen capture shows the screen as a whole: how its parts work together in context. Avoid duplicating a component’s standalone state in every screen that uses it.

For each screen, prioritize three categories of states:

1. **Initial state** — what users see when they first arrive, including a distinct initial loading or empty state when relevant.
2. **Most common state** — a realistic, populated example of the screen in ordinary use.
3. **Integrated interaction states** — states that reveal how multiple components affect one another on that screen. For example, applying a filter and seeing its effect on results and pagination, or selecting an item and seeing the details panel update.

Capture additional screen states only when they show a meaningfully different screen composition, available actions, or user-facing outcome — for example, a screen-level error, a confirmation dialog that changes the surrounding workflow, or a responsive difference that would otherwise be missed.

**Avoid duplication with component documentation:**

- Capture a component’s standalone states in its component document.
- Capture a screen state when the component’s state matters in context — especially when it changes or interacts with other screen regions.
- Don’t repeat the same isolated component state as a screen screenshot just because that component appears there. The screen capture should add context or show an interaction that the component capture cannot.
- Don’t capture every combination of component states. Choose representative combinations that explain how the screen behaves.

Every board in the Budget Penpot file has a committed PNG export stored in the owning component or screen document's asset subdirectory. Name each Penpot export file `<board-id>.penpot.png` using the board ID, not the board name. Link each Budget board ID in the table to that PNG using the format shown in the `Penpot Reference` section of `templates/screen.md` and `templates/component.md`. The owning document is the only Markdown file that links the PNG; other documents reference its `Penpot Reference` section instead of duplicating the link or image. Use `—` where no board exists for a cell. Imported third-party reference boards are exported as `<board-id>.penpot.png` files and linked from each component document's `Penpot Reference` table. Library-specific export and linking conventions (directory placement, shared vs per-component asset subdirectories, and any ownership rules) live in each library's `AGENTS.md` (for example `design_system/3rd_party/mui/AGENTS.md`, `design_system/3rd_party/toolpad/AGENTS.md`).

### Design System directory

```text
design_system/
├── AGENTS.md
├── _index.md
├── custom/
│   ├── AGENTS.md
│   ├── _index.md
│   └── <component>/
│       ├── <component>.component.md
│       ├── screenshots/
│       │   ├── <component>.screenshot-desktop.png
│       │   ├── <component>.screenshot-tablet.png
│       │   └── <component>.screenshot-mobile.png
│       └── penpot-exports/
│           └── <board-id>.penpot.png
└── 3rd_party/
    ├── mui/
    │   ├── AGENTS.md
    │   ├── _index.md
    │   └── <component>/
    │       ├── <component>.component.md
    │       └── penpot-exports/
    │           └── <board-id>.penpot.png
    └── toolpad/
        ├── AGENTS.md
        ├── _index.md
        └── <component>.component.md
```

- `AGENTS.md` — Instructions for documenting the design system.
- `custom/` — Domain-agnostic reusable components built by the application team. Generic UI building blocks (app bar, sidebar, filter selector, list pagination, etc.) not tied to any specific business domain. See `design_system/custom/AGENTS.md`.
- `3rd_party/` — Third-party component documentation (MUI, Toolpad), organized by library. These form the component foundation the application builds on. MUI component documents live in per-component subdirectories (`mui/<component>/<component>.component.md`) with a `penpot-exports/` asset subdirectory containing exported board PNGs. See `design_system/3rd_party/mui/AGENTS.md`.

## General conventions

- Give every screen, component, and flow one unique stable ID, using dot-separated lowercase kebab-case segments (for example `app.flow.expense-taxonomy.create-group`).
- Declare the ID only in its owning document.
- Use relative Markdown links, linking the ID text itself.
- Record implementation source paths when useful.
- Describe only behavior confirmed by source inspection or runtime observation.
- Do not document detailed visual measurements, colors, typography, or spacing here; those belong in `specification/`.
- Create and maintain `_index.md` catalogues when documents are added, removed, or renamed.
- Do not include implementation details such as URLs, API endpoints, command types, database references, React component names, hook names, or file paths. Describe behavior, not implementation.

## Verification

When completing inventory work, verify before reporting completion:

- Cross-references resolve, referenced screenshots exist and match their viewport, and index files are up to date.
- Every referenced component has a file; third-party component files include a Penpot Reference section.
- No URLs, API endpoints, command types, or database references appear in inventory body text; no React component names, hook names, or source paths in behavioral descriptions. The `Implementation` section may record source paths for traceability.
- Every flow has a `Form Input Values` section containing only user-provided form or editor values, with no displayed values, messages, or expected outputs, and "None." used when the flow requires no form inputs.

## Autonomy

Create, edit, rename, and reorganize inventory documents without requesting approval. Update cross-references and indexes when reorganizing. Do not modify files outside `inventory/` unless explicitly instructed.
