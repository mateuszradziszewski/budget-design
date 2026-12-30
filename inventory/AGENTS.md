# Inventory Documentation Instructions

## Purpose

`inventory/` documents the existing Budget application as implemented. Record observed facts, not proposed UX changes or future requirements.

## Structure

```text
inventory/
├── AGENTS.md
├── templates/                # Document templates; read the relevant one before creating a document
├── application/
│   ├── navigation.md
│   ├── layouts/<layout>.layout.md
│   ├── screens/_index.md, <area>/<screen>.screen.md
│   ├── components/_index.md, <domain-specific>.component.md
│   └── flows/_index.md, <area>/<flow>.flow.md
└── design_system/
    ├── _index.md
    ├── custom/               # Domain-agnostic reusable components
    │   └── _index.md, <component>.component.md
    └── 3rd_party/
        ├── mui/ (AGENTS.md, _index.md, <component>.component.md)
        └── toolpad/ (AGENTS.md, _index.md)
```

- `application/` — Custom application screens, domain-specific components, layouts, flows, and navigation.
- `design_system/` — Design tokens, primitives, patterns, conventions, domain-agnostic reusable components, and third-party component documentation (MUI, Toolpad). See [`design_system/AGENTS.md`](./design_system/AGENTS.md).

## General conventions

- Give every screen, component, and flow one unique stable ID, using dot-separated lowercase kebab-case segments (for example `app.flow.expense-taxonomy.create-group`).
- Declare the ID only in its owning document.
- Use relative Markdown links, linking the ID text itself.
- Record implementation source paths when useful.
- Describe only behavior confirmed by source inspection or runtime observation.
- Do not document detailed visual measurements, colors, typography, or spacing here; those belong in `specification/`.
- Create and maintain `_index.md` catalogues when documents are added, removed, or renamed.
- Do not include implementation details such as URLs, API endpoints, command types, database references, React component names, hook names, or file paths. Describe behavior, not implementation.

## Document templates

Read only the template you need before creating or updating a document:

- Navigation: [`templates/navigation.md`](./templates/navigation.md)
- Layout: [`templates/layout.md`](./templates/layout.md)
- Screen: [`templates/screen.md`](./templates/screen.md)
- Component: [`templates/component.md`](./templates/component.md)
- Flow: [`templates/flow.md`](./templates/flow.md)

Include only applicable sections.

## Navigation

`application/navigation.md` documents the overview, primary, secondary, and contextual navigation, and navigation behavior and screen mapping. Do not maintain a manually curated URL-to-screen mapping; routes are implementation metadata discovered from application routing configuration.

## Layouts

Document reusable application shells and content layouts observed in the implementation.

## Screens

Create one Markdown file per full-page screen. Dialogs, drawers, and transient states are documented in relevant flows or component contexts, not as separate screens.

**Component documentation rule:** List only components that are NOT already referenced in the screen's layout file. The layout documents its own components; screens document only screen-specific components.

### Screenshots

Store screenshots next to the screen document and link them with normal Markdown links. Never embed them with `![...](...)`, so agents do not pull images into context automatically. Open a screenshot only when visual inspection is the task.

## Components

### Application components (`application/components/`)

Document UX-relevant domain-specific application components: components tied to a particular business domain (wallets, accounts, expense taxonomy) rather than reusable across the application.

### Domain-agnostic reusable components (`design_system/custom/`)

Document domain-agnostic reusable components built by the application team. These are generic UI building blocks (app bar, sidebar, filter selector, list pagination, etc.) not tied to any specific business domain. See [`design_system/custom/AGENTS.md`](./design_system/custom/AGENTS.md).

### Third-party components (`design_system/3rd_party/<library>/`)

Document third-party components used by the application. Each third-party component gets its own file so that it can be linked consistently. Record the implementation package. Do not document hooks, API clients, utilities, or other purely technical modules.

### Penpot references

Component and screen documents have a `Penpot Reference` section containing `File ID` and `Page ID` bullets followed by a table mapping variants and states to frame IDs per viewport. File and page names are not recorded there; see [`penpot/AGENTS.md`](../penpot/AGENTS.md).

Every frame in the Budget Penpot file has a committed PNG export stored next to the owning component or screen document, named `<frame-name>.penpot.png`. Link each Budget frame ID in the table to its sibling PNG using the frame ID as the link text and a relative path: `[<frame-id>](./<frame-name>.penpot.png)`. The owning document is the only Markdown file that links the PNG; other documents reference its `Penpot Reference` section instead of duplicating the link or image. Use `—` where no frame exists for a cell. Imported MUI and Toolpad reference frames are not exported and remain plain frame IDs.

Define component variants and states only in their dedicated `## Variants` and `## States` sections.

## Flows

Create one document per significant user journey. Document the successful path and meaningful alternatives such as validation errors, cancellation, permission restrictions, and user-visible failures. Avoid low-level technical failure details.

Every flow has a `Form Input Values` section containing only exact values entered, selected, toggled, or changed through form or editor controls, including validation inputs. Do not include displayed values, messages, labels, ordering, or expected outputs in this section; describe those in the flow steps or alternative paths. Write "None." when the flow requires no form inputs. Values must be specific and reproducible for testing and verification; extract them from E2E test factories when available.

## Indexes

`_index.md` files are catalogues grouped by functional area. Keep them synchronized with the individual documents.

- `application/screens/_index.md` — Screen catalogue
- `application/components/_index.md` — Domain-specific component catalogue
- `application/flows/_index.md` — Flow catalogue
- `design_system/_index.md` — Design system catalogue
- `design_system/custom/_index.md` — Domain-agnostic reusable component catalogue
- `design_system/3rd_party/mui/_index.md` — MUI component catalogue

## Verification

When completing inventory work, verify before reporting completion:

- Cross-references resolve, referenced screenshots exist and match their viewport, and index files are up to date.
- Every referenced component has a file; third-party component files include a Penpot Reference section.
- No URLs, API endpoints, command types, or database references appear in inventory body text; no React component names, hook names, or source paths in behavioral descriptions. The `Implementation` section may record source paths for traceability.
- Every flow has a `Form Input Values` section containing only user-provided form or editor values, with no displayed values, messages, or expected outputs, and "None." used when the flow requires no form inputs.

## Autonomy

Create, edit, rename, and reorganize inventory documents without requesting approval. Update cross-references and indexes when reorganizing. Do not modify files outside `inventory/` unless explicitly instructed.
