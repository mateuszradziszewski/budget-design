# Rename Bank Account

- ID: `app.flow.accounts.rename`
- Purpose: User updates the name and description of an existing bank account.
- Entry Point: [`app.screen.accounts.settings`](../../screens/accounts/accounts-settings.screen.md#accounts-settings)

## Preconditions

- A bank account exists and the account settings screen is open for that account.

## Main Flow

1. The "Name and description" form is prefilled with the account's current name and description.
2. User edits Name and/or Description.
3. On blur and on submit, fields are validated: Name is required and 3–100 characters; Description is required and 3–255 characters.
4. The Save button becomes enabled when the form is dirty and has no validation errors.
5. User clicks Save.
6. On success, the form resets to the submitted values, a snackbar shows "Bank account name and description corrected", and the displayed account details update.

## Data Values

- **Name** (original → updated): "Savings Account" → "Joint Savings"
- **Description** (original → updated): "Personal savings" → "Shared household savings"

## Alternative Paths

### Validation Error

The invalid field shows an error message below the input; the Save button is disabled while validation errors exist.

### Save Unavailable

Before any field is changed, Save is disabled because the form is not dirty.

### Operation Failure

A snackbar shows "Could not correct bank account name and description"; the entered values remain in the form.

### Cancellation

The form has no Cancel button. Leaving the screen discards unsaved edits.

## Related Components

- [`mui.component.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.component.button`](../../../3rd_party/mui/button.component.md#button)
