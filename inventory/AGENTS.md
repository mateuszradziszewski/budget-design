# Inventory Documentation Instructions

## Purpose

`inventory/` documents the existing Budget application as implemented. Record observed facts, not proposed UX changes or future requirements.

## Structure

```text
inventory/
├── AGENTS.md
├── navigation.md
├── layouts/
│   └── <layout>.layout.md
├── screens/
│   ├── _index.md
│   └── <area>/<screen>.screen.md
├── components/
│   ├── _index.md
│   ├── application/
│   └── mui/
└── flows/
    ├── _index.md
    └── <area>/<flow>.flow.md
```

## General conventions

- Give every screen, component, and flow one unique stable ID.
- Declare the ID only in its owning document.
- Use relative Markdown links, linking the ID text itself.
- Record implementation source paths when useful.
- Describe only behavior confirmed by source inspection or runtime observation.
- Do not document detailed visual measurements, colors, typography, or spacing here; those belong in `specification/`.
- Create and maintain `_index.md` catalogues when documents are added, removed, or renamed.

## Navigation

`navigation.md` documents:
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

- Component: [`app.sidebar`](./components/application/sidebar.component.md#app-sidebar)
- Purpose: Primary application navigation.
- Items:
  - Accounts → [`accounts.list`](./screens/accounts/list.screen.md#accounts-list)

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
  - [`component.id`](../components/path/file.component.md#heading)
```

## Screens

Create one Markdown file per full-page screen. Dialogs, drawers, and transient states are documented in relevant flows or component contexts, not as separate screens.

### Screen template

```markdown
# Screen Name

- ID: `domain.screen`
- Purpose: Brief description.
- Layout: [`layout.name`](../layouts/name.layout.md#layout-name)
- States: Default, Empty, Loading, Error

## Components

- [`component.id`](../../components/path/file.component.md#heading)

## Interactions

- Action: [`flow.id`](../../flows/path/file.flow.md#heading)

## Implementation

- Source: `src/path/to/Screen.tsx`
```

Include only applicable sections.

**Component documentation rule:** List only components that are NOT already referenced in the screen's layout file. The layout documents its own components; screens document only screen-specific components.

## Components

Document UX-relevant components:
- Shared application components.
- Domain-specific composite components.
- Standard MUI components used by the application.
- Customized MUI components and application-specific variants.

Do not document hooks, API clients, utilities, or other purely technical modules.

### Component template

```markdown
# Component Name

- ID: `component.id`
- Type: Custom / MUI
- Purpose: Brief description.
- Built on: [`base.component`](../path/file.component.md#heading)

## Used By

- [`screen.id`](../../screens/path/file.screen.md#heading)

## Structure

Describe important visual or functional elements.

## Behavior

Describe observable behavior and supported interactions.

## Implementation

- Source: `src/path/to/Component.tsx`
```

Include only applicable sections.

For MUI component documents, record the implementation package and the corresponding imported design-system reference. Do not claim a customization where none exists.

## Flows

Create one document per significant user journey. Document the successful path and meaningful alternatives such as validation errors, cancellation, permission restrictions, and user-visible failures. Avoid low-level technical failure details.

### Flow template

```markdown
# Flow Name

- ID: `flow.domain.action`
- Purpose: Brief description.
- Entry Point: [`screen.id`](../../screens/path/file.screen.md#heading)

## Preconditions

- Required conditions.

## Main Flow

1. User performs an action.
2. Application responds.
3. User provides input.
4. Application completes the operation.

## Alternative Paths

### Validation Error

Describe the observed behavior.

### Cancellation

Describe the observed behavior.

### Operation Failure

Describe the user-visible failure behavior.

## Related Components

- [`component.id`](../../components/path/file.component.md#heading)
```

## Indexes

`_index.md` files are catalogues grouped by functional area. Keep them synchronized with the individual documents.

## Autonomy

Create, edit, rename, and reorganize inventory documents without requesting approval. Update cross-references and indexes when reorganizing. Do not modify files outside `inventory/` unless explicitly instructed.
