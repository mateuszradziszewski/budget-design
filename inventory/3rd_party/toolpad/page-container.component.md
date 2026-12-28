# Page Container

- ID: `toolpad.component.page-container`
- Source: Toolpad
- Purpose: Content container for feature screens that provides the section breadcrumb and page heading area.

## Penpot Reference

Penpot reference file: [penpot.toolpad.dashboard-layout](../../../penpot/toolpad/dashboard-layout.penpot.md#dashboard-layout)

## Structure

| Element | Description |
|---|---|
| Breadcrumb area | Breadcrumb trail identifying the current section |
| Content area | Region that renders the active screen |

## Behavior

- Shows a breadcrumb rooted at "Dashboard" followed by the active section, for example "Dashboard / Bank Accounts".
- Wraps the active feature screen content within the application layout.
