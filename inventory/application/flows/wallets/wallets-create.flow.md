# Create Wallet

- ID: `app.flow.wallets.create`
- Purpose: User creates a new wallet.
- Entry Point: [`app.screen.wallets.list`](../../screens/wallets/wallets-list.screen.md#wallets-list)

## Preconditions

- User is on the Wallets list screen.

## Main Flow

1. User clicks "Add new" in the list header or "Add new wallet" in the empty state.
2. Application navigates to the new wallet form.
3. User enters a Name, selects a Currency, and configures the Usage timeline.
4. Validation runs on blur and on submit; Save is disabled while the form is not dirty or has validation errors.
5. User clicks Save.
6. On success, a snackbar shows "Wallet created", the form resets, and the application navigates to the wallets list.

## Form Input Values

- **Name**: Cash Wallet
- **Currency**: PLN
- **Usage timeline**: one interval, start 2025-01-01, no end date (open-ended)

## Alternative Paths

### Validation Error

Invalid fields show error text and form alerts; Save remains disabled while validation errors exist. Name is required (3–100 characters); Currency is required; the usage timeline requires at least one interval, each end date must be after or equal to its start date, intervals cannot overlap, and intervals must be in chronological order.

### Unavailable Currency

Currencies already associated with another wallet are disabled in the currency selector and labelled "(already taken)" (the wallet's current currency remains selectable in edit contexts).

### Cancellation

The form has no Cancel button. Leaving the screen discards the entered values.

### Creation Failure

A snackbar shows "Could not create wallet"; the user remains on the form.

## Related Components

- [`mui.component.text-field`](../../../design_system/3rd_party/mui/text-field/text-field.component.md#text-field)
- [`mui.component.select`](../../../design_system/3rd_party/mui/select/select.component.md#select)
- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
