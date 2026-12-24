# Close Bank Account

- ID: `flow.accounts.close`
- Purpose: User closes an open bank account by selecting a close date.
- Entry Point: [`accounts.settings`](../../screens/accounts/settings.screen.md#accounts-settings)

## Preconditions

- The bank account is open (`closedAt` is not set; status chip shows "Open").
- The bank account settings screen is open.

## Main Flow

1. The Timeline section shows "Current Status: Open", a disabled "Open Date" field with the account's opening date, a disabled "Close Date" field, and a "Close account" button.
2. User clicks "Close account".
3. A confirmation dialog opens with title "Confirm Bank Account Closure", message "Are you sure you want to close this bank account?", and buttons "Cancel" and "Confirm".
4. User clicks "Confirm"; the dialog closes and the "Close Date" field becomes enabled.
5. User selects a close date; the field is required and validates with the message "Close date is required".
6. The "Close account" button is replaced by a Save button, disabled while the form is not dirty or has validation errors.
7. User clicks Save; the application sends the `CLOSE_BANK_ACCOUNT` command with the bank account number and the end-of-day close instant.
8. On success, a snackbar shows "Bank account closed successfully"; the status changes to "Closed" and the timeline switches to the reopen form.

## Alternative Paths

### Cancellation

Clicking "Cancel" or dismissing the confirmation dialog closes it; the "Close Date" field remains disabled and no command is sent.

### Validation Error

The close date is required; an error is shown below the field and Save remains disabled while the value is invalid or unchanged.

### Operation Failure

A snackbar shows "Could not close bank account"; the bank account remains open.

## Related Components

- [`mui.dialog`](../../../3rd_party/mui/dialog.component.md#dialog)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)
