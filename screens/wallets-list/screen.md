# Screen: Wallets list

**Route:** `/wallets`  
**Viewports:** desktop, tablet, mobile  
**State:** DRAFT  
**Penpot page:** `wallets-list`  
**Penpot frames:** `wallets-list-desktop`, `wallets-list-tablet`, `wallets-list-mobile`  
**E2E tests:** (none yet)

## Purpose

List of wallets with balances and usage timeline. Each row links to wallet settings.

## Layout

- Page heading + "Create wallet" button.
- Wallet list: name, currency, balance, usage summary.
- Empty state.

## Components used

| Area | MUI component | Variant | Tokens |
|---|---|---|---|
| Page heading | Typography | h5 | typography.h5 |
| Create button | Button | contained | color.primary.main |
| Wallet row | ListItem | default | color.action.hover (hover) |
| Balance | Typography | body1 | typography.body1 |
| Empty state | Typography | body2 | color.text.secondary |

## Interaction states

- **Hover row:** `color.action.hover`.
- **Selected row:** `color.primary.light`.
- **Empty:** helper text + create button.

## Responsive behaviour

- Table desktop; cards mobile.
