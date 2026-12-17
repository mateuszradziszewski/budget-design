# Screen: Wallet settings

**Route:** `/wallets/:id`  
**Viewports:** desktop, tablet, mobile  
**State:** DRAFT  
**Penpot page:** `wallet-settings`  
**Penpot frames:** `wallet-settings-desktop`, `wallet-settings-tablet`, `wallet-settings-mobile`  
**E2E tests:** (none yet)

## Purpose

Edit settings of a single wallet: rename, change currency, change usage timeline, remove wallet.

## Layout

- Page heading with wallet name.
- Settings cards: General, Usage Timeline, Danger Zone (remove wallet).

## Components used

| Area | MUI component | Variant | Tokens |
|---|---|---|---|
| Page heading | Typography | h5 | typography.h5 |
| Settings card | Paper | card | color.background.paper |
| Section heading | Typography | subtitle1 | typography.subtitle1 |
| Danger heading | Typography | body2 | color.error.main |
| Dialog | Dialog | default | color.background.paper |

## Interaction states

- **Dirty form:** save enabled.
- **Remove:** confirmation dialog, destructive color.

## Responsive behaviour

- Single column; cards stack; mobile full-screen dialogs.
