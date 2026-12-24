# Rename Wallet

- ID: `flow.wallets.rename`
- Purpose: User updates the name of an existing wallet.
- Entry Point: [`wallets.settings`](../../screens/wallets/settings.screen.md#wallets-settings)

## Preconditions

- A wallet exists and its settings screen is open at `/wallets/:id`.

## Main Flow

1. The "Name" form is prefilled with the wallet's current name.
2. User edits the Name field.
3. On blur and on submit, the field is validated: required, 3–100 characters.
4. The Save button becomes enabled when the form is dirty and has no validation errors.
5. User clicks Save; the application sends the `CORRECT_WALLET_NAME` command with the wallet aggregate ID and the new name.
6. On success, the form resets to the submitted value and a snackbar shows "Wallet name corrected"; a read-model update refreshes the displayed wallet details.

## Alternative Paths

### Validation Error

The invalid field shows an error message below the input; the Save button is disabled while validation errors exist.

### Save Unavailable

Before the name is changed, Save is disabled because the form is not dirty.

### Operation Failure

A snackbar shows "Could not correct wallet name"; the entered value remains in the form.

### Cancellation

The form has no Cancel button. Leaving the screen discards unsaved edits.

## Related Components

- [`mui.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)
