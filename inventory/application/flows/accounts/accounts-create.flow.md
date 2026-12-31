# Create Account

- ID: `app.flow.accounts.create`
- Purpose: User creates a new bank account.
- Entry Point: [`app.screen.accounts.list`](../../screens/accounts/accounts-list.screen.md#accounts-list)

## Preconditions

- User is on the Accounts list screen.

## Main Flow

1. User clicks "Add new" in the list header or "Add new bank account" in the empty state.
2. Application navigates to the new bank account form.
3. User enters Account number (IBAN), Name, Description, Currency, and Opened at.
4. Validation runs on blur and on submit; Save is disabled while the form is not dirty or has validation errors.
5. User clicks Save.
6. On success, a snackbar shows "Bank account created", the form resets, and the application navigates to the accounts list.

## Form Input Values

- **Account number**: PL61 1090 1014 0000 0712 1981 2874
- **Name**: Personal Checking
- **Description**: Everyday spending account
- **Currency**: PLN
- **Opened at**: 2025-01-15

## Alternative Paths

### Validation Error

Invalid fields show error text below the input; Save remains disabled while validation errors exist. Validation rules: Account number must match `XXYY YYYY YYYY YYYY YYYY YYYY YYYY`; Name 3–100 characters; Description 3–255 characters; Currency required; Opened at must be a past date and is required.

### Cancellation

The form has no Cancel button. Leaving the screen discards the entered values.

### Creation Failure

A snackbar shows "Could not create bank account"; the user remains on the form.

## Related Components

- [`mui.component.text-field`](../../../design_system/3rd_party/mui/text-field/text-field.component.md#text-field)
- [`mui.component.select`](../../../design_system/3rd_party/mui/select/select.component.md#select)
- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
