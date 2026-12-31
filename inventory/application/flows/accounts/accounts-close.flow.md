# Close Bank Account

- ID: `app.flow.accounts.close`
- Purpose: User closes an open bank account by selecting a close date.
- Entry Point: [`app.screen.accounts.settings`](../../screens/accounts/accounts-settings.screen.md#accounts-settings)

## Preconditions

- The bank account is open (the status shows "Open").
- The bank account settings screen is open.

## Main Flow

1. The Timeline section shows "Current Status: Open", a disabled "Open Date" field with the account's opening date, a disabled "Close Date" field, and a "Close account" button.
2. User clicks "Close account".
3. A confirmation dialog opens with title "Confirm Bank Account Closure", message "Are you sure you want to close this bank account?", and buttons "Cancel" and "Confirm".
4. User clicks "Confirm"; the dialog closes and the "Close Date" field becomes enabled.
5. User selects a close date; the field is required and validates with the message "Close date is required".
6. The "Close account" button is replaced by a Save button, disabled while the form is not dirty or has validation errors.
7. User clicks Save.
8. On success, a snackbar shows "Bank account closed successfully"; the status changes to "Closed" and the timeline switches to the reopen form.

## Form Input Values

- **Close date**: 2025-06-30

## Alternative Paths

### Cancellation

Clicking "Cancel" or dismissing the confirmation dialog closes it; the "Close Date" field remains disabled and no change is saved.

### Validation Error

The close date is required; an error is shown below the field and Save remains disabled while the value is invalid or unchanged.

### Operation Failure

A snackbar shows "Could not close bank account"; the bank account remains open.

## Related Components

- [`mui.component.dialog`](../../../design_system/3rd_party/mui/dialog/dialog.component.md#dialog)
- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
