# Change Wallet Currency

- ID: `app.flow.wallets.change-currency`
- Purpose: User changes the currency of an existing wallet after an explicit confirmation while respecting currencies already assigned to other wallets.
- Entry Point: [`app.screen.wallets.settings`](../../screens/wallets/wallets-settings.screen.md#wallets-settings)

## Preconditions

- A wallet exists and the wallet settings screen is open for it.
- The "Currency" card shows the wallet's current currency in a disabled select and a "Change currency" button.

## Main Flow

1. User clicks "Change currency".
2. A confirmation dialog opens with title "Confirm Currency Change", message "Are you sure you want to change the currency for this wallet? This action may have implications for existing transactions.", and buttons "Cancel" and "Change Currency".
3. User clicks "Change Currency"; the dialog closes, the Currency select becomes enabled, and the "Change currency" button is replaced by a Save button.
4. Save is disabled until the selected currency differs from the wallet's current currency and validation passes.
5. User opens the Currency select. The current currency remains selectable; a currency associated with another wallet is disabled and labelled with " (already taken)".
6. User selects an available currency and clicks Save.
7. On success, the form resets to the submitted value, the select becomes disabled again, the button reverts to "Change currency", and a snackbar shows "Wallet currency corrected".

## Form Input Values

- **New currency to select**: "Dolar amerykański" (USD)

## Alternative Paths

### Loading Currencies

While the available wallet currencies are loading, the select is disabled and shows a disabled option labelled "Loading currencies..." until the real options appear.

### Unavailable Currency

Currencies already associated with another wallet are disabled and suffixed with " (already taken)", so they cannot be selected. The wallet's own current currency stays enabled even though it is associated with this wallet.

### Save Unavailable

Before a different available currency is selected, the Save button is disabled because the form has no changes.

### Validation Error

Currency is required. If validation fails, error text appears below the field and Save remains disabled while the error exists.

### Cancellation

Clicking "Cancel" or dismissing the confirmation dialog closes it without enabling the select; "Change currency" remains available and no change is saved.

### Leaving Edit Mode

After confirmation there is no Cancel action for the currency form. Leaving the screen discards an unsubmitted currency selection.

### Operation Failure

A snackbar shows "Could not correct wallet currency"; the user remains on the settings screen.

## Related Components

- [`app.component.snackbar-feedback`](../../../design_system/custom/snackbar-feedback.component.md#snackbar-feedback)
- [`mui.component.dialog`](../../../design_system/3rd_party/mui/dialog/dialog.component.md#dialog)
- [`mui.component.select`](../../../design_system/3rd_party/mui/select/select.component.md#select)
- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
