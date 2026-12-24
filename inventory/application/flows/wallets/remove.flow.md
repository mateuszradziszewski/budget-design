# Remove Wallet

- ID: `flow.wallets.remove`
- Purpose: User removes a wallet that has no associated cash operations.
- Entry Point: [`wallets.settings`](../../screens/wallets/settings.screen.md#wallets-settings)

## Preconditions

- The wallet settings screen is open.
- The wallet has no associated cash operations (`associatedCashOperationsCount === 0`).

## Main Flow

1. The "Danger Zone" section shows a "Remove Wallet" button.
2. User clicks "Remove Wallet"; a confirmation dialog opens with title "Remove Wallet", message `Are you sure you want to remove the wallet "<name>"? This action cannot be undone.`, and buttons "Cancel" and "Remove".
3. User clicks "Remove"; the dialog closes and the application sends the `REMOVE_WALLET` command with the wallet aggregate ID.
4. On success, a snackbar shows "Wallet removed", the wallet is removed from the wallet list state, and the application navigates to `/wallets`.

## Alternative Paths

### Blocked Removal

When the wallet has associated cash operations (`associatedCashOperationsCount > 0`), the "Remove Wallet" button is disabled.

If the confirmation dialog is shown for such a wallet, its message reads `Cannot remove wallet "<name>" because it has associated cash operations.`

### Cancellation

Clicking "Cancel" or dismissing the confirmation dialog closes it; no command is sent.

### Operation Failure

A snackbar shows "Could not remove wallet"; the user remains on the wallet settings screen.

## Related Components

- [`mui.dialog`](../../../3rd_party/mui/dialog.component.md#dialog)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)
