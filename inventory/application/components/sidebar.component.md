# Sidebar

- ID: `app.component.sidebar`
- Source: Custom
- Purpose: Primary navigation sidebar listing the Main items and Settings sections.
- Composed components: [`toolpad.component.dashboardLayout`](../../3rd_party/toolpad/dashboard-layout.component.md#dashboard-layout), [`mui.component.drawer`](../../3rd_party/mui/drawer.component.md#drawer)

## Penpot Reference

- Frame: Not yet defined
- Status: Not yet defined

## Structure

| Element | Description |
|---|---|
| Section headers | "Main items" and "Settings" |
| Divider | Separates the Main items section from Settings |
| Navigation items | Dashboard, Bank Accounts, Wallets, Expense Taxonomy, each with an icon |
| Active indicator | Highlights the current navigation target |

## Behavior

- Rendered by the application layout from the configured navigation sections.
- Desktop: shown expanded alongside the content.
- Tablet: shown as a collapsed icon-only rail; the app bar navigation toggle is available.
- Mobile: hidden by default; the app bar navigation toggle opens the navigation as an overlay.
- The active item follows the current functional area, including nested detail screens such as an account or wallet settings screen.

## Implementation

- Source: `budget-frontend/src/application/application_shell/navigation.ts`, `layout.tsx`, `application_shell.tsx`
