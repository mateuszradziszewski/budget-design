# Inventory Documentation Instructions

## Purpose

`inventory/` documents the existing Budget application as implemented. Record observed facts, not proposed UX changes or future requirements.

## Structure

```text
inventory/
├── AGENTS.md
├── application/
│   ├── navigation.md
│   ├── layouts/
│   │   └── <layout>.layout.md
│   ├── screens/
│   │   ├── _index.md
│   │   └── <area>/<screen>.screen.md
│   ├── components/
│   │   ├── _index.md
│   │   └── <component>.component.md
│   └── flows/
│       ├── _index.md
│       └── <area>/<flow>.flow.md
└── 3rd_party/
    ├── mui/
    │   ├── _index.md
    │   └── <component>.component.md
    └── toolpad/
        └── _index.md
```

- `application/` — Custom application screens, components, layouts, flows, and navigation.
- `3rd_party/` — Third-party component documentation (MUI, Toolpad), organized by library.

## General conventions

- Give every screen, component, and flow one unique stable ID.
- Declare the ID only in its owning document.
- Use relative Markdown links, linking the ID text itself.
- Record implementation source paths when useful.
- Describe only behavior confirmed by source inspection or runtime observation.
- Do not document detailed visual measurements, colors, typography, or spacing here; those belong in `specification/`.
- Create and maintain `_index.md` catalogues when documents are added, removed, or renamed.
- Do not include implementation details such as URLs, API endpoints, command types, database references, React component names, hook names, or file paths. Describe behavior, not implementation.

## Navigation

`application/navigation.md` documents:
1. Overview.
2. Primary navigation.
3. Secondary navigation.
4. Contextual navigation.
5. Navigation behavior and navigation-to-screen mapping.

Do not maintain a manually curated URL-to-screen mapping. Routes are implementation metadata and should be discovered from application routing configuration.

### Navigation template

```markdown
# Application Navigation

## Overview

Brief description of the navigation model.

## Primary Navigation

### Sidebar

- Component: [`app.component.sidebar`](./components/sidebar.component.md#sidebar)
- Purpose: Primary application navigation.
- Items:
  - Accounts → [`app.screen.accounts.list`](./screens/accounts/accounts-list.screen.md#accounts-list)

## Secondary Navigation

Describe tabs, breadcrumbs, and other secondary navigation.

## Contextual Navigation

Describe navigation between related entities or contextual resources.

## Navigation Behavior

Describe active-item selection, visibility conditions, and browser history behavior.
```

## Layouts

Document reusable application shells and content layouts observed in the implementation.

### Layout template

```markdown
# Layout Name

- ID: `layout.name`
- Purpose: Brief description of the layout structure.

## Structure

Describe the regions and their roles.

- **Region name**: description.
  - [`component.id`](../components/file.component.md#heading)
```

## Screens

Create one Markdown file per full-page screen. Dialogs, drawers, and transient states are documented in relevant flows or component contexts, not as separate screens.

### Screen template

```markdown
# Screen Name

- ID: `app.screen.area.feature`
- Purpose: Brief description.
- Layout: [`layout.name`](../../layouts/name.layout.md#layout-name)
- States: Default, Empty, Loading, Error

## Components

- [`component.id`](../../../3rd_party/mui/file.component.md#heading)

## Interactions

- Action: [`app.flow.id`](../../flows/path/area-flow.flow.md#heading)

## Implementation

- Source: `src/path/to/Screen.tsx`
```

Include only applicable sections.

**Component documentation rule:** List only components that are NOT already referenced in the screen's layout file. The layout documents its own components; screens document only screen-specific components.

## Components

### Application components (`application/components/`)

Document UX-relevant custom application components:
- Shared application components.
- Domain-specific composite components.

### Third-party components (`3rd_party/<library>/`)

Document third-party components used by the application. Each third-party component gets its own file so that it can be linked consistently and carry a Penpot frame reference.

Do not document hooks, API clients, utilities, or other purely technical modules.

### Component template

```markdown
# Component Name

- ID: `component.id`
- Source: Custom / MUI / Toolpad / ...
- Purpose: Brief description.
- Composed components: [`base.component`](../../path/file.component.md#heading)

## Penpot Reference

- Frame: `path/to/frame`
- Status: Not yet defined

## Structure

Describe important visual or functional elements.

## Behavior

Describe observable behavior and supported interactions.

## Implementation

- Source: `src/path/to/Component.tsx`
```

Include only applicable sections.

For third-party component documents, record the implementation package and the corresponding imported design-system reference. The Penpot Reference section links to the corresponding Penpot frame when available; mark as "Not yet defined" when no frame exists yet.

## Flows

Create one document per significant user journey. Document the successful path and meaningful alternatives such as validation errors, cancellation, permission restrictions, and user-visible failures. Avoid low-level technical failure details.

### Flow template

```markdown
# Flow Name

- ID: `app.flow.domain.action`
- Purpose: Brief description.
- Entry Point: [`app.screen.id`](../../screens/area/area-feature.screen.md#heading)

## Preconditions

- Required conditions.

## Main Flow

1. User performs an action.
2. Application responds.
3. User provides input.
4. Application completes the operation.

## Data Values

For steps that require user input or display data, specify the exact test values:

- **Step: Fill account name** → "Personal Checking"
- **Step: Set initial balance** → 2500
- **Step: Select currency** → PLN

These values should be reproducible for testing and verification. Extract from E2E test factories when available.

## Alternative Paths

### Validation Error

Describe the observed behavior.

### Cancellation

Describe the observed behavior.

### Operation Failure

Describe the user-visible failure behavior.

## Related Components

- [`component.id`](../../../3rd_party/mui/file.component.md#heading)
```

## Indexes

`_index.md` files are catalogues grouped by functional area. Keep them synchronized with the individual documents.

- `application/screens/_index.md` — Screen catalogue
- `application/components/_index.md` — Application component catalogue
- `application/flows/_index.md` — Flow catalogue
- `3rd_party/mui/_index.md` — MUI component catalogue

## Verification

When completing inventory work, verify the following before reporting completion:

### Structural integrity

- All cross-references resolve (screen → flow → component links point to existing files).
- All referenced screenshots exist and match their viewport.
- Index files are up to date with actual documents.

### Component definition completeness

- Every referenced component has a file (in `application/components/` or `3rd_party/<library>/`).
- Third-party component files include a Penpot Reference section.

### No implementation details

- No URLs, API endpoints, command types, or database references appear in inventory files.
- No React component names, hook names, or source file paths in behavioral descriptions.
- The `Implementation` section may record source paths for traceability, but the body text describes behavior only.

### Flow completeness

- Every flow has a "Data Values" section for steps requiring input.
- Data values are specific and reproducible.

## Autonomy

Create, edit, rename, and reorganize inventory documents without requesting approval. Update cross-references and indexes when reorganizing. Do not modify files outside `inventory/` unless explicitly instructed.
