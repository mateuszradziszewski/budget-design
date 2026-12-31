# Rename Wallet

- ID: `app.flow.wallets.rename`
- Purpose: User updates the name of an existing wallet.
- Entry Point: [`app.screen.wallets.settings`](../../screens/wallets/wallets-settings.screen.md#wallets-settings)

## Preconditions

- A wallet exists and the wallet settings screen is open for that wallet.

## Main Flow

1. The "Name" form is prefilled with the wallet's current name.
2. User edits the Name field.
3. On blur and on submit, the field is validated: required, 3–100 characters.
4. The Save button becomes enabled when the form is dirty and has no validation errors.
5. User clicks Save.
6. On success, the form resets to the submitted value and a snackbar shows "Wallet name corrected"; the displayed wallet details update.

## Form Input Values

- **Name**: "Personal Spending"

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

- [`mui.component.text-field`](../../../design_system/3rd_party/mui/text-field/text-field.component.md#text-field)
- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
