# Screen: Bank Account record

**Route:** `/bank-accounts/record`  
**Viewports:** desktop, tablet, mobile  
**State:** DRAFT  
**Penpot page:** `bank-account-record`  
**Penpot frames:** `bank-account-record-desktop`, `bank-account-record-tablet`, `bank-account-record-mobile`  
**E2E tests:** (none yet)

## Purpose

Create a new bank account record: name, currency, initial balance, optional timeline.

## Layout

- Page heading ("New Bank Account").
- Form card with fields: account name, currency dropdown, initial balance, timeline.
- Save / Cancel actions at bottom.

## Components used

| Area | MUI component | Variant | Tokens |
|---|---|---|---|
| Page heading | Typography | h5 | typography.h5 |
| Form card | Paper | card | color.background.paper |
| Text field | TextField | filled | color.background.paper |
| Currency select | Select | default | color.background.paper |
| Save button | Button | contained | color.primary.main |
| Cancel button | Button | outlined | color.text.secondary |

## Interaction states

- **Field validation:** error text `color.error.main` under invalid field.
- **Saving:** submit button disabled + loading state.
- **Success:** toast/notification `color.success.main`.

## Responsive behaviour

- Single column form; mobile full-width card.
