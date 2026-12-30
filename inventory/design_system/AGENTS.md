# Design System — Inventory Instructions

## Purpose

`inventory/design_system/` documents the design system observed in the implemented Budget application. Record design tokens, visual primitives, patterns, and conventions as they exist in the running application. Document only what is observed; do not propose changes or record approved specification here.

## Structure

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
│           └── <frame-name>.penpot.png
└── 3rd_party/
    ├── mui/
    │   ├── AGENTS.md
    │   ├── _index.md
    │   └── <component>.component.md
    └── toolpad/
        ├── AGENTS.md
        ├── _index.md
        └── <component>.component.md
```

- `tokens/` — Color palette, typography scale, spacing scale, elevation/shadow, breakpoints, and other foundational design tokens extracted from the application theme.
- `primitives/` — Visual primitives and atomic elements (e.g., icon set, divider styles, surface treatments) not covered by third-party component documentation.
- `patterns/` — Reusable interaction patterns, layout conventions, and compositional rules observed across screens.
- `custom/` — Domain-agnostic reusable components built by the application team. Generic UI building blocks (app bar, sidebar, filter selector, list pagination, etc.) not tied to any specific business domain. See [`custom/AGENTS.md`](./custom/AGENTS.md).
- `3rd_party/` — Third-party component documentation (MUI, Toolpad), organized by library. These form the component foundation the application builds on.

Sections without documents yet are future placeholders. Do not create stub files; create a document only when there is observed content to record.

## General conventions

- Use the same stable ID and naming conventions as the rest of inventory (lowercase kebab-case, dot-separated segments).
- Declare an ID exactly once in its owning document.
- Describe only behavior and appearance confirmed by source inspection or runtime observation.
- Do not invent tokens, colors, measurements, or patterns.
- Mark unavailable information as unknown or not verified.

## Third-party components (`3rd_party/<library>/`)

Document third-party components used by the application. Each third-party component gets its own file so that it can be linked consistently. Record the implementation package. Do not document hooks, API clients, utilities, or other purely technical modules.

Each library subdirectory maintains its own `AGENTS.md` and `_index.md` catalogue. See the library-specific instructions before creating or editing documents there.

## Tokens

Token documents record a single category of design tokens (e.g., `tokens/colors.md`, `tokens/typography.md`). Use tables for token definitions with columns: token name, value, usage notes. Record token names as they appear in the application theme source.

## Primitives

Primitive documents describe atomic visual elements not provided by third-party components. Follow the component template from [`templates/component.md`](../templates/component.md) where applicable.

## Patterns

Pattern documents describe reusable interaction or layout conventions. Use descriptive headings and include:
- Pattern name and stable ID
- Where the pattern appears (screens or components that use it)
- Behavior description
- Variant states if any

## Verification

When completing design system work, verify before reporting completion:

- Cross-references resolve and index files are up to date.
- Token values match the application theme source.
- No implementation details (URLs, API endpoints, command types, database references) appear in behavioral descriptions.
- The `Implementation` section may record source paths for traceability.

## Autonomy

Create, edit, rename, and reorganize design system documents without requesting approval. Update cross-references and indexes when reorganizing. Do not modify files outside `inventory/design_system/` unless explicitly instructed.
