# Change Wallet Usage Timeline

- ID: `app.flow.wallets.change-usage-timeline`
- Purpose: User changes the usage timeline of an existing wallet after an explicit confirmation.
- Entry Point: [`app.screen.wallets.settings`](../../screens/wallets/wallets-settings.screen.md#wallets-settings)

## Preconditions

- A wallet exists and the wallet settings screen is open for it.
- The "Usage Timeline" card shows the timeline view, a disabled interval editor below it, and a "Change timeline" button.

## Main Flow

1. The timeline view shows the wallet's intervals labelled `Usage interval N`; the interval editor's date fields are disabled, and its delete controls and "Add Interval" button are hidden.
2. User clicks "Change timeline".
3. A confirmation dialog opens with title "Confirm Timeline Change", message "Are you sure you want to change the usage timeline for this wallet? This action may have implications for existing transactions.", and buttons "Cancel" and "Change Timeline".
4. User clicks "Change Timeline"; the dialog closes, the date fields become enabled, each interval card shows a delete control, "Add Interval" appears, and "Change timeline" is replaced by a Save button disabled until the timeline changes and validates.
5. User edits the interval dates, clicks "Add Interval" to append an open-ended interval, or removes an interval when more than one exists. The timeline view updates with the edits.
6. Clicking an interval bar in the timeline view scrolls its interval card into view and highlights it for 2 seconds.
7. User clicks Save.
8. On success, the form resets to the submitted timeline, the editor becomes disabled again, the button reverts to "Change timeline", and a snackbar shows "Wallet usage timeline corrected".

## Form Input Values

- **Edited interval**: start date 2025-01-01, end date 2025-06-30
- **Added interval**: start date 2025-07-01, no end date (open-ended)
- **End date before start date**: start 2025-07-01, end 2025-06-30
- **Overlapping intervals**: interval 1 from 2025-01-01 to 2025-12-31 and interval 2 from 2025-06-01 to 2025-12-31
- **Out-of-order intervals**: interval 1 from 2025-07-01 to 2025-12-31 followed by interval 2 from 2025-01-01 to 2025-06-30

## Alternative Paths

### Save Unavailable

Before the timeline is changed, the Save button is disabled because the form has no changes.

### Validation Error

Invalid intervals produce error alerts above the interval editor, and Save remains disabled while the errors exist. The possible messages are "At least one interval is required", "End date must be after start date", "Intervals cannot overlap", and "Intervals must be in chronological order".

### Removing an Interval

With two or more intervals, clicking an interval's delete control removes it. When only one interval remains, clicking delete has no effect because at least one interval is required.

### Cancellation

Clicking "Cancel" or dismissing the confirmation dialog closes it without enabling the editor; "Change timeline" remains available and no change is saved.

### Leaving Edit Mode

After confirmation there is no Cancel action for the timeline form. Leaving the screen discards unsubmitted timeline edits.

### Operation Failure

A snackbar shows "Could not correct wallet usage timeline"; the user remains on the settings screen.

## Related Components

- [`app.component.interval-timeline`](../../../design_system/custom/interval-timeline.component.md#interval-timeline)
- [`app.component.form-alerts`](../../../design_system/custom/form-alerts.component.md#form-alerts)
- [`app.component.snackbar-feedback`](../../../design_system/custom/snackbar-feedback.component.md#snackbar-feedback)
- [`mui.component.dialog`](../../../design_system/3rd_party/mui/dialog/dialog.component.md#dialog)
- [`mui.component.date-time`](../../../design_system/3rd_party/mui/date-time/date-time.component.md#date-time)
- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
