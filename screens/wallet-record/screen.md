# Screen: Wallet record

**Route:** `/wallets/record`  
**Viewports:** desktop, tablet, mobile  
**State:** DRAFT  
**Penpot page:** `wallet-record`  
**Penpot frames:** `wallet-record-desktop`, `wallet-record-tablet`, `wallet-record-mobile`  
**E2E tests:** (none yet)

## Purpose

Create a new wallet record: name, currency, usage timeline.

## Layout

- Page heading ("New Wallet").
- Form card with fields.
- Save / Cancel actions.

## Components used

| Area | MUI component | Variant | Tokens |
|---|---|---|---|
| Page heading | Typography | h5 | typography.h5 |
| Form card | Paper | card | color.background.paper |
| Text field | TextField | filled | color.background.paper |
| Save button | Button | contained | color.primary.main |
| Cancel button | Button | outlined | color.text.secondary |

## Interaction states

- **Field validation:** error text under invalid field.
- **Saving:** disabled + loading.
- **Success:** toast notification.

## Responsive behaviour

- Single column; mobile full-width card.
