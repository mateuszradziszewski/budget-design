# Edit Expense Category Applicability Timeline

- ID: `app.flow.expense-taxonomy.edit-applicability-timeline`
- Purpose: User edits the applicability timeline of an existing expense category from its Details panel.
- Entry Point: [`app.screen.expense-taxonomy.list`](../../screens/expense-taxonomy/expenseTaxonomy-list.screen.md#expense-taxonomy-list)

## Preconditions

- The expense taxonomy contains a category and the category is selected in the hierarchy.
- The details panel shows the "Applicability" card with the timeline view and an "Edit Timeline" button.

## Main Flow

1. The "Applicability" card shows the category's timeline view with interval labels `Applicability interval N` and an outlined "Edit Timeline" button.
2. User clicks "Edit Timeline"; the interval editor appears below the timeline view with enabled "Start Date (Optional)" and "End Date (Optional)" fields, a delete control on each interval card, an "Add Interval" button, and "Save Timeline" (contained) and "Cancel" (outlined) buttons. The "Edit Timeline" button is hidden.
3. User edits the interval dates, clicks "Add Interval" to append an open-ended interval, or removes an interval when more than one exists. The timeline view updates immediately with the changes.
4. Clicking an interval bar in the timeline view scrolls its interval card into view and highlights it for 2 seconds.
5. User clicks "Save Timeline"; the applicability timeline is saved, the editor closes, and the "Edit Timeline" button returns.
6. No snackbar is shown for this save action.

## Form Input Values

- **Edited interval**: start date 2025-01-01, end date 2025-12-31
- **Second interval**: start date 2026-01-01, no end date (open-ended)

## Alternative Paths

### Cancel

Clicking "Cancel" restores the previously saved timeline, closes the editor, hides the interval editor controls, and shows the "Edit Timeline" button again. No confirmation is requested.

### Minimum One Interval

The editor always keeps at least one interval. Clicking an interval's delete control when only one interval remains has no effect. With two or more intervals, delete removes the selected interval card and its timeline bar.

### Save Unavailable Changes

"Save Timeline" is shown as an enabled action while the editor is open, including before any interval value has been changed.

### Unsaved Changes on Selection Change

While the timeline editor is open, selecting another hierarchy node or starting creation of a new group or category opens the "Unsaved Changes" confirmation dialog. "Cancel" in that dialog keeps the current selection and timeline editor open; "Discard" discards the timeline edits and switches to the requested selection.

### Validation

This editor shows no inline validation alerts. The one-interval minimum is enforced by preventing removal of the final interval; date-order, overlap, and chronological-order messages are not shown for category applicability timelines.

### Save Failure

No dedicated failure snackbar is shown for "Save Timeline". If the save request fails, the editor remains open.

### Separate From General Form

The "Save" button in the category's General form does not save applicability timeline changes. Timeline changes are saved only through "Save Timeline".

## Related Components

- [`app.component.interval-timeline`](../../../design_system/custom/interval-timeline.component.md#interval-timeline)
- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
- [`mui.component.dialog`](../../../design_system/3rd_party/mui/dialog/dialog.component.md#dialog)
- [`mui.component.date-time`](../../../design_system/3rd_party/mui/date-time/date-time.component.md#date-time)
