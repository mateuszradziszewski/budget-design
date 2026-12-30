# Custom Design System Components — Inventory Instructions

## Purpose

`inventory/design_system/custom/` documents domain-agnostic reusable components built by the application team. These are custom components that are not tied to any specific domain (wallets, accounts, expense taxonomy) and can be used across the application as generic UI building blocks.

Domain-specific components remain in `application/components/`. Third-party components are documented in `design_system/3rd_party/`.

## Structure

```text
custom/
├── AGENTS.md
├── _index.md
└── <component>/
    ├── <component>.component.md
    ├── screenshots/
    │   ├── <component>.screenshot-desktop.png
    │   ├── <component>.screenshot-tablet.png
    │   └── <component>.screenshot-mobile.png
    └── penpot-exports/
        └── <frame-name>.penpot.png
```

## Conventions

- Follow the component template from [`templates/component.md`](../../templates/component.md).
- Use the same stable ID and naming conventions as the rest of inventory (lowercase kebab-case, dot-separated segments).
- Declare an ID exactly once in its owning document.
- Describe only behavior and appearance confirmed by source inspection or runtime observation.
- Do not document detailed visual measurements, colors, typography, or spacing here; those belong in `specification/`.

## What belongs here

A component belongs in `custom/` when it is:
- Built by the application team (not third-party)
- Reusable across multiple domains/areas of the application
- Not specific to a single business domain (e.g., not only about wallets or accounts)

Examples: app bar, sidebar, filter selector, list pagination, loading skeletons, snackbar feedback, form alerts.

## What does NOT belong here

- Domain-specific components (e.g., a component only used in the expense taxonomy tree) → `application/components/`
- Third-party components (MUI, Toolpad) → `design_system/3rd_party/`

## Penpot references

Component documents have a `Penpot Reference` section containing a `Page ID` bullet followed by a table mapping variants and states to frame IDs per viewport. See [Penpot Project References](../../../penpot-references.md) for file and page naming conventions.

Every frame in the Budget Penpot file has a committed PNG export stored in the owning component document’s asset subdirectory. Link each Budget frame ID in the table using the format shown in the `Penpot Reference` section of [`templates/component.md`](../../templates/component.md).

## Verification

When completing custom component work, verify before reporting completion:

- Cross-references resolve and index files are up to date.
- Every referenced component has a file.
- No implementation details (URLs, API endpoints, command types, database references) appear in behavioral descriptions. The `Implementation` section may record source paths for traceability.

## Autonomy

Create, edit, rename, and reorganize custom component documents without requesting approval. Update cross-references and indexes when reorganizing. Do not modify files outside `inventory/design_system/custom/` unless explicitly instructed.
