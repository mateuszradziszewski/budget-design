# Create Account

- ID: `flow.accounts.create`
- Purpose: User creates a new bank account.
- Entry Point: [`accounts.list`](../../screens/accounts/list.screen.md#accounts-list)

## Preconditions

- User has access to account management.

## Main Flow

1. User clicks "Create account" on the accounts list page.
2. Application navigates to the account record form.
3. User enters account name, currency, and initial balance.
4. User clicks Save.
5. Application validates and creates the account; navigates to the new account settings.

## Alternative Paths

### Validation Error

Application shows error text under the invalid field; Save remains disabled until valid.

### Cancellation

User clicks Cancel; application navigates back to the accounts list without saving.

### Creation Failure

Application shows an inline error or toast notification.

## Related Components

- [`mui.textField`](../../components/mui/text-field.component.md#text-field)
- [`mui.select`](../../components/mui/select.component.md#select)
- [`mui.button`](../../components/mui/button.component.md#button)
