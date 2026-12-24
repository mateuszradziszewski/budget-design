# Reopen Bank Account

- ID: `flow.accounts.reopen`
- Purpose: User reopens a closed bank account.
- Entry Point: [`accounts.settings`](../../screens/accounts/settings.screen.md#accounts-settings)

## Preconditions

- The bank account is closed (`closedAt` is set; status chip shows "Closed").
- The bank account settings screen is open.

## Main Flow

1. The Timeline section shows "Current Status: Closed", disabled "Open Date" and "Close Date" fields with the closed account's dates, and a "Reopen account" button.
2. User clicks "Reopen account".
3. A confirmation dialog opens with title "Confirm Bank Account Reopening", message "Are you sure you want to reopen this bank account?", and buttons "Cancel" and "Confirm".
4. User clicks "Confirm"; the dialog closes and the application sends the `REOPEN_BANK_ACCOUNT` command with the bank account number.
5. On success, a snackbar shows "Bank account reopened successfully"; the status returns to "Open" and the timeline shows the close form.

## Alternative Paths

### Cancellation

Clicking "Cancel" or dismissing the confirmation dialog closes it; no command is sent.

### Operation Failure

A snackbar shows "Could not reopen bank account"; the account remains closed.

## Related Components

- [`mui.dialog`](../../../3rd_party/mui/dialog.component.md#dialog)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)
