# Date Time

- ID: `mui.component.date-time`
- Source: MUI X
- Purpose: Calendar date picker used for form dates and date filter values.

## Structure

| Element | Description |
|---|---|
| Date field | Labelled date input with a calendar picker and optional error helper text below it. |
| Filter date picker | Unlabelled date picker under a property heading inside the filter builder. |

## Variants

| Variant | Description |
|---|---|
| Date Field | Labelled date input with a calendar picker and optional error helper text below it. |
| Filter Date Picker | Unlabelled date picker under a property heading inside the filter builder. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | The field has a valid value or is optional and empty. | Shows the date field and calendar picker. |
| Error | A required date is missing or the value is invalid. | Shows error text below the field and keeps form submission disabled. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Date Field | Default | — | — | — |
| Date Field | Error | — | — | — |
| Filter Date Picker | Default | — | — | — |

## Behavior

- Used for account "Opened at", "Open Date", and "Close Date" fields, timeline "Start Date (Optional)" and "End Date (Optional)" fields, and the "Closed at" filter value.
- Selecting a date in the "Closed at" filter stage completes the filter immediately and shows the selected date in `YYYY-MM-DD` form in the filter chip.
- Invalid or missing required dates show error text below the field and keep form submission disabled while the error remains.
- Related components: [`app.component.filter-selector`](../../application/components/filter-selector.component.md#filter-selector), [`app.component.interval-timeline`](../../application/components/interval-timeline.component.md#interval-timeline).
