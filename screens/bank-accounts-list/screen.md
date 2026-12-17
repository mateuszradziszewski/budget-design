# Screen: Bank Accounts list

**Route:** `/bank-accounts`  
**Viewports:** desktop, tablet, mobile  
**State:** DRAFT  
**Penpot page:** `bank-accounts-list`  
**Penpot frames:** `bank-accounts-list-desktop`, `bank-accounts-list-tablet`, `bank-accounts-list-mobile`  
**E2E tests:** (none yet)

## Purpose

List of bank accounts with balances. Each row links to the account settings page; a
"Create account" action opens a record form.

## Layout

- Page heading + "Create account" button (top right).
- Table or list of accounts: name, currency, balance, last activity.
- Empty state when no accounts exist.

## Components used

| Area | MUI component | Variant | Tokens |
|---|---|---|---|
| Page heading | Typography | h5 | typography.h5 |
| Create button | Button | contained | color.primary.main |
| Account list | List / Table | default | spacing.unit, border.color |
| Account row | ListItem | default | color.action.hover (hover) |
| Balance | Typography | body1 | typography.body1 |
| Empty state | Typography | body2 | color.text.secondary |

## Interaction states

- **Hover row:** `color.action.hover` background.
- **Selected row:** `color.primary.light` background.
- **Empty:** helper text + create button.

## Responsive behaviour

- **Desktop:** full-width table.
- **Tablet:** table with horizontal scroll if needed.
- **Mobile:** list cards instead of table columns.
