# Wallets Settings

- ID: `app.screen.wallets.settings`
- Purpose: Edit settings of a single wallet — name, currency, usage timeline — and remove the wallet.
- Layout: [`app.layout.main`](../../../layouts/main.layout.md#main-layout)
- States: Default (In use or Not in use), Loading, Error, Validation Error, Confirmation Dialog Open, Currency Editing Enabled, Timeline Editing Enabled, Operation Failure

## Penpot Reference

Penpot reference file: [penpot.budget.wallet-settings](../../../../../penpot/budget/screens/wallet-settings.penpot.md#wallet-settings)

## States

| State | Reached When | Visible Content and Copy | Controls and Regions |
|---|---|---|---|
| **Default (In use or Not in use)** | Opening settings for an existing wallet. | The content area shows the heading "Wallet Settings" with the wallet name and a status chip ("In use" or "Not in use") below it. Stacked cards follow in order: "Name" (prefilled Name field), "Currency" (currency select showing the currency display name), "Usage Timeline" (interval timeline view with an interval editor below), and "Danger Zone" (error-coloured "Remove Wallet" button). | Name field with a disabled Save button; disabled currency select and contained "Change currency" button; contained "Change timeline" button with disabled interval editor below; "Remove Wallet" button, disabled when the wallet has associated cash operations. |
| **Loading** | While the wallet settings are loading. | The heading "Wallet Settings" is followed by a centered circular progress indicator and the message "Loading wallet...". | None; settings cards are not shown. |
| **Error** | When loading fails or the wallet is not found. | The heading "Wallet Settings" is followed by error-coloured text showing the load error or "Wallet not found". | None; settings cards are not shown. |
| **Validation Error** | Entering an invalid Name, or invalid intervals while editing the usage timeline. | Invalid Name shows error text below the field; Name is required and 3–100 characters ("Has to be at least 3 characters long", "Has to be at most 100 characters long"). While editing the usage timeline, interval validation messages ("At least one interval is required", "End date must be after start date", "Intervals cannot overlap", "Intervals must be in chronological order") appear as form alerts. | Save stays disabled. |
| **Confirmation Dialog Open** | Requesting a currency change, requesting a timeline change, or requesting wallet removal. | A modal confirmation dialog shows a title, message, error-coloured confirming action, and a "Cancel" action: "Confirm Currency Change" / "Are you sure you want to change the currency for this wallet? This action may have implications for existing transactions." / confirm action "Change Currency"; "Confirm Timeline Change" / "Are you sure you want to change the usage timeline for this wallet? This action may have implications for existing transactions." / confirm action "Change Timeline"; "Remove Wallet" / `Are you sure you want to remove the wallet "<name>"? This action cannot be undone.` / confirm action "Remove" (shows "Removing..." while submitting). For a wallet with associated cash operations, the message instead reads `Cannot remove wallet "<name>" because it has associated cash operations.` | "Cancel" action and the dialog's confirming action. |
| **Currency Editing Enabled** | Confirming the currency change dialog. | The dialog closes, the currency select becomes enabled, and the "Change currency" button is replaced with a Save submit button. | Currency select; Save disabled until the value is changed and valid. |
| **Timeline Editing Enabled** | Confirming the timeline change dialog. | The dialog closes, the interval editor becomes enabled (date fields, remove control per interval, and "Add Interval"), and the "Change timeline" button is replaced with a Save submit button. | Interval date fields, per-interval remove controls, "Add Interval" button; Save disabled while the timeline is unchanged or invalid. |
| **Operation Failure** | When a save operation fails. | A snackbar displays the failure message and the user remains on the settings screen: "Could not correct wallet name" for renaming, "Could not correct wallet currency" for changing currency, "Could not correct wallet usage timeline" for changing the timeline, and "Could not remove wallet" for removal. | User stays on the settings screen with the current controls intact. |

## Components

- [`app.component.interval-timeline`](../../../components/interval-timeline.component.md#interval-timeline)
- [`app.component.form-alerts`](../../../components/form-alerts.component.md#form-alerts)
- [`app.component.snackbar-feedback`](../../../components/snackbar-feedback.component.md#snackbar-feedback)
- [`mui.component.typography`](../../../../3rd_party/mui/typography.component.md#typography)
- [`mui.component.chip`](../../../../3rd_party/mui/chip.component.md#chip)
- [`mui.component.paper`](../../../../3rd_party/mui/paper.component.md#paper)
- [`mui.component.text-field`](../../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.component.select`](../../../../3rd_party/mui/select.component.md#select)
- [`mui.component.dialog`](../../../../3rd_party/mui/dialog.component.md#dialog)
- [`mui.component.button`](../../../../3rd_party/mui/button.component.md#button)

## Screenshots

Every documented state must be captured at all configured viewport types (desktop, tablet, mobile). Captured screenshots are linked below; states not yet captured are marked accordingly.

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| **Default (In use or Not in use)** | [Wallets settings - in use desktop](./wallets-settings.screenshot-desktop.png) | [Wallets settings - in use tablet](./wallets-settings.screenshot-tablet.png) | [Wallets settings - in use mobile](./wallets-settings.screenshot-mobile.png) |
| **Loading** | [Wallets settings - loading desktop](./wallets-settings.loading.screenshot-desktop.png) | [Wallets settings - loading tablet](./wallets-settings.loading.screenshot-tablet.png) | [Wallets settings - loading mobile](./wallets-settings.loading.screenshot-mobile.png) |
| **Error** | [Wallets settings - error desktop](./wallets-settings.error.screenshot-desktop.png) | [Wallets settings - error tablet](./wallets-settings.error.screenshot-tablet.png) | [Wallets settings - error mobile](./wallets-settings.error.screenshot-mobile.png) |
| **Validation Error** | [Wallets settings - validation error desktop](./wallets-settings.validation-error.screenshot-desktop.png) | [Wallets settings - validation error tablet](./wallets-settings.validation-error.screenshot-tablet.png) | [Wallets settings - validation error mobile](./wallets-settings.validation-error.screenshot-mobile.png) |
| **Confirmation Dialog Open** | [Wallets settings - confirmation dialog open desktop](./wallets-settings.confirmation-dialog-open.screenshot-desktop.png) | [Wallets settings - confirmation dialog open tablet](./wallets-settings.confirmation-dialog-open.screenshot-tablet.png) | [Wallets settings - confirmation dialog open mobile](./wallets-settings.confirmation-dialog-open.screenshot-mobile.png) |
| **Currency Editing Enabled** | [Wallets settings - currency editing enabled desktop](./wallets-settings.currency-editing-enabled.screenshot-desktop.png) | [Wallets settings - currency editing enabled tablet](./wallets-settings.currency-editing-enabled.screenshot-tablet.png) | [Wallets settings - currency editing enabled mobile](./wallets-settings.currency-editing-enabled.screenshot-mobile.png) |
| **Timeline Editing Enabled** | [Wallets settings - timeline editing enabled desktop](./wallets-settings.timeline-editing-enabled.screenshot-desktop.png) | [Wallets settings - timeline editing enabled tablet](./wallets-settings.timeline-editing-enabled.screenshot-tablet.png) | [Wallets settings - timeline editing enabled mobile](./wallets-settings.timeline-editing-enabled.screenshot-mobile.png) |
| **Operation Failure** | [Wallets settings - operation failure desktop](./wallets-settings.operation-failure.screenshot-desktop.png) | [Wallets settings - operation failure tablet](./wallets-settings.operation-failure.screenshot-tablet.png) | [Wallets settings - operation failure mobile](./wallets-settings.operation-failure.screenshot-mobile.png) |

## Interactions

- Rename wallet: [`app.flow.wallets.rename`](../../../flows/wallets/wallets-rename.flow.md#rename-wallet)
- Change currency: [`app.flow.wallets.change-currency`](../../../flows/wallets/wallets-change-currency.flow.md#change-wallet-currency)
- Change usage timeline: [`app.flow.wallets.change-usage-timeline`](../../../flows/wallets/wallets-change-usage-timeline.flow.md#change-wallet-usage-timeline)
- Remove wallet: [`app.flow.wallets.remove`](../../../flows/wallets/wallets-remove.flow.md#remove-wallet)
