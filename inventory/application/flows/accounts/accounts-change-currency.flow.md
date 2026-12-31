# Change Bank Account Currency

- ID: `app.flow.accounts.change-currency`
- Purpose: User changes the currency of an existing bank account after an explicit confirmation.
- Entry Point: [`app.screen.accounts.settings`](../../screens/accounts/accounts-settings.screen.md#accounts-settings)

## Preconditions

- A bank account exists and the account settings screen is open for it.
- The "Currency" card shows the account's current currency in a disabled select and a "Change currency" button.

## Main Flow

1. User clicks "Change currency".
2. A confirmation dialog opens with title "Confirm Currency Change", message "Are you sure you want to change the currency for this bank account? This action may have implications for existing transactions.", and buttons "Cancel" and "Change Currency".
3. User clicks "Change Currency"; the dialog closes, the Currency select becomes enabled, and the "Change currency" button is replaced by a Save button.
4. Save is disabled until the selected currency differs from the account's current currency and validation passes.
5. User selects the new currency and clicks Save.
6. On success, the form resets to the submitted value, the select becomes disabled again, the button reverts to "Change currency", and a snackbar shows "Bank account currency changed".

## Form Input Values

- **New currency to select**: "Euro" (EUR)

## Alternative Paths

### Save Unavailable

Before a different currency is selected, the Save button is disabled because the form has no changes.

### Validation Error

Currency is required. If validation fails, error text appears below the field and Save remains disabled while the error exists.

### Cancellation

Clicking "Cancel" or dismissing the confirmation dialog closes it without enabling the select; "Change currency" remains available and no change is saved.

### Leaving Edit Mode

After confirmation there is no Cancel action for the currency form. Leaving the screen discards an unsubmitted currency selection.

### Operation Failure

A snackbar shows "Could not change bank account currency"; the user remains on the settings screen.

## Related Components

- [`app.component.snackbar-feedback`](../../../design_system/custom/snackbar-feedback.component.md#snackbar-feedback)
- [`mui.component.dialog`](../../../design_system/3rd_party/mui/dialog/dialog.component.md#dialog)
- [`mui.component.select`](../../../design_system/3rd_party/mui/select/select.component.md#select)
- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
