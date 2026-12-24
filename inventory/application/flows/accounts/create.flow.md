# Create Account

- ID: `flow.accounts.create`
- Purpose: User creates a new bank account.
- Entry Point: [`accounts.list`](../../screens/accounts/list.screen.md#accounts-list)

## Preconditions

- User is on the Accounts list screen.

## Main Flow

1. User clicks "Add new" in the list header or "Add new bank account" in the empty state.
2. Application navigates to `/bank-accounts/record`, showing the "New bank account" form.
3. User enters Account number (IBAN), Name, Description, Currency, and Opened at.
4. Validation runs on blur and on submit; Save is disabled while the form is not dirty or has validation errors.
5. User clicks Save; the application sends the `OPEN_BANK_ACCOUNT` command.
6. On success, a snackbar shows "Bank account created", the form resets, and the application navigates to `/bank-accounts`.

## Alternative Paths

### Validation Error

Invalid fields show error text below the input; Save remains disabled while validation errors exist. Validation rules: Account number must match `XXYY YYYY YYYY YYYY YYYY YYYY YYYY`; Name 3–100 characters; Description 3–255 characters; Currency required; Opened at must be a past date and is required.

### Cancellation

The form has no Cancel button. Leaving the screen discards the entered values.

### Creation Failure

A snackbar shows "Could not create bank account"; the user remains on the form.

## Related Components

- [`mui.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.select`](../../../3rd_party/mui/select.component.md#select)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)
