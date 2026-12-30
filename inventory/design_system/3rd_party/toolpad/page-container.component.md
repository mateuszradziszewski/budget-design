# Page Container

- ID: `toolpad.component.page-container`
- Source: Toolpad
- Purpose: Content container for feature screens that provides the section breadcrumb and page heading area.

## Structure

| Element | Description |
|---|---|
| Breadcrumb area | Breadcrumb trail identifying the current section |
| Content area | Region that renders the active screen |

## Variants

| Variant | Description |
|---|---|
| Default | Content container providing the section breadcrumb and page heading area. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | A feature screen is rendered within the layout. | Shows the breadcrumb rooted at "Dashboard" followed by the active section and the active screen content area. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Default | — | — | — |

## Behavior

- Shows a breadcrumb rooted at "Dashboard" followed by the active section, for example "Dashboard / Bank Accounts".
- Wraps the active feature screen content within the application layout.
