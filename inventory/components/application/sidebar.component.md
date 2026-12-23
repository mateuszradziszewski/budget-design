# Sidebar

- ID: `app.sidebar`
- Type: Custom
- Purpose: Primary navigation sidebar listing functional areas (Bank Accounts, Wallets, Expense Taxonomy).
- Built on: [`mui.drawer`](../mui/drawer.component.md#drawer)

## Used By

- [`app.shell`](../../screens/shell/application.screen.md#application-shell)

## Structure

| Element | Description |
|---|---|
| Nav items | One per functional area, each linking to the corresponding screen |
| Active indicator | Highlights the current navigation target |

## Behavior

- Desktop: permanently expanded (240px).
- Tablet: permanently collapsed to icons (64px) or temporary.
- Mobile: temporary overlay, toggled by hamburger button.

## Implementation

- Source: `budget-frontend/src/framework/shell/`
