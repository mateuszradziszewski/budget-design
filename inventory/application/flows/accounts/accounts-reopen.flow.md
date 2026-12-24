# Reopen Bank Account

- ID: `app.flow.accounts.reopen`
- Purpose: User reopens a closed bank account.
- Entry Point: [`app.screen.accounts.settings`](../../screens/accounts/accounts-settings.screen.md#accounts-settings)

## Preconditions

- The bank account is closed (the status shows "Closed").
- The bank account settings screen is open.

## Main Flow

1. The Timeline section shows "Current Status: Closed", disabled "Open Date" and "Close Date" fields with the closed account's dates, and a "Reopen account" button.
2. User clicks "Reopen account".
3. A confirmation dialog opens with title "Confirm Bank Account Reopening", message "Are you sure you want to reopen this bank account?", and buttons "Cancel" and "Confirm".
4. User clicks "Confirm"; the dialog closes.
5. On success, a snackbar shows "Bank account reopened successfully"; the status returns to "Open" and the timeline shows the close form.

## Data Values

No user input is required — the action is a single confirmation.

## Alternative Paths

### Cancellation

Clicking "Cancel" or dismissing the confirmation dialog closes it; no change is applied.

### Operation Failure

A snackbar shows "Could not reopen bank account"; the account remains closed.

## Related Components

- [`mui.component.dialog`](../../../3rd_party/mui/dialog.component.md#dialog)
- [`mui.component.button`](../../../3rd_party/mui/button.component.md#button)
