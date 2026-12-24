# Sidebar

- ID: `app.sidebar`
- Type: Custom
- Purpose: Primary navigation sidebar listing functional areas (Main items: Dashboard; Settings: Bank Accounts, Wallets, Expense Taxonomy).
- Built on: [`mui.drawer`](../../3rd_party/mui/drawer.component.md#drawer)

## Used By

- [`app.shell`](../../screens/shell/application.screen.md#application-shell)

## Structure

| Element | Description |
|---|---|
| Section headers | "Main items" and "Settings" |
| Divider | Separates the Main items section from Settings |
| Navigation items | Dashboard, Bank Accounts, Wallets, Expense Taxonomy, each with an icon |
| Active indicator | Highlights the current navigation target |

## Behavior

- Configured in `navigation.ts` and passed to Toolpad `ReactRouterAppProvider`; rendered by `DashboardLayout`.
- Desktop: shown expanded alongside the content.
- Tablet: shown as a collapsed icon-only rail; the app bar navigation toggle is available.
- Mobile: hidden by default; the app bar navigation toggle opens the navigation drawer as an overlay.
- Active items are matched against route patterns configured for Bank Accounts and Wallets (including nested `:id` routes).

## Implementation

- Source: `budget-frontend/src/application/application_shell/navigation.ts`, `layout.tsx`, `application_shell.tsx`
