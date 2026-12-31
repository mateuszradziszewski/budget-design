# Accounts Settings

- ID: `app.screen.accounts.settings`
- Purpose: Edit settings of a single bank account — name and description, currency, and usage timeline (close or reopen).
- Layout: [`app.layout.main`](../../../layouts/main.layout.md#main-layout)

## States

| State | Reached When | Visible Content and Copy | Controls and Regions |
|---|---|---|---|
| **Default (Open or Closed)** | Opening settings for an existing bank account. | The content area shows the heading "Bank Account Settings" with the account number and a status chip ("Open" or "Closed") below it. Stacked cards follow in order: "Name and description" (prefilled Name and Description fields), "Currency" (currency select showing the currency display name), a divider, and "Timeline". For an open account, Timeline shows "Current Status: Open", an "Open Date" field with the opening date, and an empty "Close Date" field. For a closed account, Timeline shows "Current Status: Closed" and "Open Date" and "Close Date" fields with the account's dates. | Name and Description fields with a disabled Save button; disabled currency select and contained "Change currency" button; disabled "Open Date" field; contained "Close account" button when open or contained "Reopen account" button when closed. |
| **Loading** | While the account settings are loading. | The heading "Bank Account Settings" is followed by a centered circular progress indicator and the message "Loading bank account...". | None; settings cards are not shown. |
| **Error** | When loading fails or the account is not found. | The heading "Bank Account Settings" is followed by error-coloured text showing the load error or "Bank account not found". | None; settings cards are not shown. |
| **Validation Error** | Entering invalid Name or Description values, or a missing or invalid Close Date while closing. | Invalid Name and Description fields show error text below the input. Name is required and 3–100 characters ("Has to be at least 3 characters long", "Has to be at most 100 characters long"); Description is required and 3–255 characters. When closing an account, a missing or invalid Close Date shows "Close date is required". | Save stays disabled. |
| **Confirmation Dialog Open** | Requesting a currency change, closing an open account, or reopening a closed account. | A modal confirmation dialog shows a title, message, error-coloured confirming action, and a "Cancel" action: "Confirm Currency Change" / "Are you sure you want to change the currency for this bank account? This action may have implications for existing transactions." / confirm action "Change Currency"; "Confirm Bank Account Closure" / "Are you sure you want to close this bank account?" / confirm action "Confirm"; "Confirm Bank Account Reopening" / "Are you sure you want to reopen this bank account?" / confirm action "Confirm". | "Cancel" action and the dialog's confirming action. |
| **Currency Editing Enabled** | Confirming the currency change dialog. | The dialog closes, the currency select becomes enabled, and the "Change currency" button is replaced with a Save submit button. | Currency select; Save disabled until the value is changed and valid. |
| **Close Date Enabled** | Confirming the account closure dialog. | The dialog closes, the "Close Date" field becomes enabled, and the "Close account" button is replaced with a Save submit button. | "Close Date" field; Save disabled until the date is valid and the form is changed. |
| **Operation Failure** | When a save operation fails. | A snackbar displays the failure message and the user remains on the settings screen: "Could not correct bank account name and description" for renaming, "Could not change bank account currency" for changing currency, "Could not close bank account" for closing, and "Could not reopen bank account" for reopening. | User stays on the settings screen with the current controls intact. |

## Penpot Reference

- Page ID: missing

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| Default (Open or Closed) | — | — | — |
| Loading | — | — | — |
| Error | — | — | — |
| Validation Error | — | — | — |
| Confirmation Dialog Open | — | — | — |
| Currency Editing Enabled | — | — | — |
| Close Date Enabled | — | — | — |
| Operation Failure | — | — | — |

## Screenshots

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| **Default (Open or Closed)** | [Accounts settings - open desktop](./accounts-settings.screenshot-desktop.png) | [Accounts settings - open tablet](./accounts-settings.screenshot-tablet.png) | [Accounts settings - open mobile](./accounts-settings.screenshot-mobile.png) |
| **Loading** | [Accounts settings - loading desktop](./accounts-settings.loading.screenshot-desktop.png) | [Accounts settings - loading tablet](./accounts-settings.loading.screenshot-tablet.png) | [Accounts settings - loading mobile](./accounts-settings.loading.screenshot-mobile.png) |
| **Error** | [Accounts settings - error desktop](./accounts-settings.error.screenshot-desktop.png) | [Accounts settings - error tablet](./accounts-settings.error.screenshot-tablet.png) | [Accounts settings - error mobile](./accounts-settings.error.screenshot-mobile.png) |
| **Validation Error** | [Accounts settings - validation error desktop](./accounts-settings.validation-error.screenshot-desktop.png) | [Accounts settings - validation error tablet](./accounts-settings.validation-error.screenshot-tablet.png) | [Accounts settings - validation error mobile](./accounts-settings.validation-error.screenshot-mobile.png) |
| **Confirmation Dialog Open** | [Accounts settings - confirmation dialog open desktop](./accounts-settings.confirmation-dialog-open.screenshot-desktop.png) | [Accounts settings - confirmation dialog open tablet](./accounts-settings.confirmation-dialog-open.screenshot-tablet.png) | [Accounts settings - confirmation dialog open mobile](./accounts-settings.confirmation-dialog-open.screenshot-mobile.png) |
| **Currency Editing Enabled** | [Accounts settings - currency editing enabled desktop](./accounts-settings.currency-editing-enabled.screenshot-desktop.png) | [Accounts settings - currency editing enabled tablet](./accounts-settings.currency-editing-enabled.screenshot-tablet.png) | [Accounts settings - currency editing enabled mobile](./accounts-settings.currency-editing-enabled.screenshot-mobile.png) |
| **Close Date Enabled** | [Accounts settings - close date enabled desktop](./accounts-settings.close-date-enabled.screenshot-desktop.png) | [Accounts settings - close date enabled tablet](./accounts-settings.close-date-enabled.screenshot-tablet.png) | [Accounts settings - close date enabled mobile](./accounts-settings.close-date-enabled.screenshot-mobile.png) |
| **Operation Failure** | [Accounts settings - operation failure desktop](./accounts-settings.operation-failure.screenshot-desktop.png) | [Accounts settings - operation failure tablet](./accounts-settings.operation-failure.screenshot-tablet.png) | [Accounts settings - operation failure mobile](./accounts-settings.operation-failure.screenshot-mobile.png) |

## Components

- [`app.component.snackbar-feedback`](../../../../design_system/custom/snackbar-feedback.component.md#snackbar-feedback)
- [`mui.component.typography`](../../../../design_system/3rd_party/mui/typography/typography.component.md#typography)
- [`mui.component.chip`](../../../../design_system/3rd_party/mui/chip/chip.component.md#chip)
- [`mui.component.paper`](../../../../design_system/3rd_party/mui/paper/paper.component.md#paper)
- [`mui.component.text-field`](../../../../design_system/3rd_party/mui/text-field/text-field.component.md#text-field)
- [`mui.component.select`](../../../../design_system/3rd_party/mui/select/select.component.md#select)
- [`mui.component.dialog`](../../../../design_system/3rd_party/mui/dialog/dialog.component.md#dialog)
- [`mui.component.button`](../../../../design_system/3rd_party/mui/button/button.component.md#button)

## Interactions

- Rename account (name and description): [`app.flow.accounts.rename`](../../../flows/accounts/accounts-rename.flow.md#rename-bank-account)
- Change currency: [`app.flow.accounts.change-currency`](../../../flows/accounts/accounts-change-currency.flow.md#change-bank-account-currency)
- Close account when open: [`app.flow.accounts.close`](../../../flows/accounts/accounts-close.flow.md#close-bank-account)
- Reopen account when closed: [`app.flow.accounts.reopen`](../../../flows/accounts/accounts-reopen.flow.md#reopen-bank-account)
