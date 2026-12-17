# Screen: Bank Account settings

**Route:** `/bank-accounts/:id`  
**Viewports:** desktop, tablet, mobile  
**State:** DRAFT  
**Penpot page:** `bank-account-settings`  
**Penpot frames:** `bank-account-settings-desktop`, `bank-account-settings-tablet`, `bank-account-settings-mobile`  
**E2E tests:** (none yet)

## Purpose

Edit settings of a single bank account: rename, change currency, view timeline, close/reopen.

## Layout

- Page heading with account name.
- Settings cards: General (name, currency), Timeline, Danger Zone (close account).
- Dialogs for rename / change currency / close / reopen.

## Components used

| Area | MUI component | Variant | Tokens |
|---|---|---|---|
| Page heading | Typography | h5 | typography.h5 |
| Settings card | Paper | card | color.background.paper, radius.card |
| Section heading | Typography | subtitle1 | typography.subtitle1 |
| Text field | TextField | filled | color.background.paper |
| Dropdown | Select | default | color.background.paper |
| Danger heading | Typography | body2 | color.error.main |
| Dialog | Dialog | default | color.background.paper |

## Interaction states

- **Dirty form:** save button enabled; unsaved changes indicator.
- **Delete/close:** confirmation dialog, destructive `color.error.main`.

## Responsive behaviour

- Single column on all viewports; cards stack vertically; mobile uses full-screen dialogs.
