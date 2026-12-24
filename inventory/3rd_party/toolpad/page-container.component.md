# Page Container

- ID: `toolpad.component.pageContainer`
- Source: Toolpad
- Purpose: Content container for feature screens that provides the section breadcrumb and page heading area.

## Penpot Reference

- Frame: Not yet defined
- Status: Not yet defined
## Structure

| Element | Description |
|---|---|
| Breadcrumb area | Breadcrumb trail identifying the current section |
| Content area | Region that renders the active screen |

## Behavior

- Shows a breadcrumb rooted at "Dashboard" followed by the active section, for example "Dashboard / Bank Accounts".
- Wraps the active feature screen content within the application layout.

## Implementation

- Source: `@toolpad/core/PageContainer`
- Used in: `budget-frontend/src/application/application_shell/layout.tsx`
