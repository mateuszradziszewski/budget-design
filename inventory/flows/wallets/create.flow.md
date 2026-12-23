# Create Wallet

- ID: `flow.wallets.create`
- Purpose: User creates a new wallet.
- Entry Point: [`wallets.list`](../../screens/wallets/list.screen.md#wallets-list)

## Preconditions

- User has access to wallet management.

## Main Flow

1. User clicks "Create wallet" on the wallets list page.
2. Application navigates to the wallet record form.
3. User enters wallet name, currency, and usage timeline.
4. User clicks Save.
5. Application validates and creates the wallet; navigates to the new wallet settings.

## Alternative Paths

### Validation Error

Application shows error text under the invalid field; Save remains disabled until valid.

### Cancellation

User clicks Cancel; application navigates back to the wallets list without saving.

### Creation Failure

Application shows an inline error or toast notification.

## Related Components

- [`mui.textField`](../../components/mui/text-field.component.md#text-field)
- [`mui.button`](../../components/mui/button.component.md#button)
