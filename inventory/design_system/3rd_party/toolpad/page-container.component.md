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

- Page ID: `f58314f6-2d68-802a-8009-25471b6eac24`

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Default | [66d1fee0-31ae-80b4-8009-254e10e32795](penpot-exports/66d1fee0-31ae-80b4-8009-254e10e32795.penpot.png) | [e98df511-0f51-802f-8009-256a11e8cfa4](penpot-exports/e98df511-0f51-802f-8009-256a11e8cfa4.penpot.png) | [e98df511-0f51-802f-8009-256a13a1a46e](penpot-exports/e98df511-0f51-802f-8009-256a13a1a46e.penpot.png) |

There are no standalone Page Container boards; the three Dashboard Layout boards show the breadcrumb and page heading area within the layout's content region at each viewport.

## Behavior

- Shows a breadcrumb rooted at "Dashboard" followed by the active section, for example "Dashboard / Bank Accounts".
- Wraps the active feature screen content within the application layout.
