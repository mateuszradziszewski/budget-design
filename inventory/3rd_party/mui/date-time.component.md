# Date Time

- ID: `mui.component.date-time`
- Source: MUI X
- Purpose: Calendar date picker used for form dates and date filter values.

## Penpot Reference

Penpot reference file: [penpot.mui.date-time](../../../penpot/budget-material-ui-components/date-time.penpot.md#date-time)

## Structure

| Element | Description |
|---|---|
| Date field | Labelled date input with a calendar picker and optional error helper text below it. |
| Filter date picker | Unlabelled date picker under a property heading inside the filter builder. |

## Behavior

- Used for account "Opened at", "Open Date", and "Close Date" fields, timeline "Start Date (Optional)" and "End Date (Optional)" fields, and the "Closed at" filter value.
- Selecting a date in the "Closed at" filter stage completes the filter immediately and shows the selected date in `YYYY-MM-DD` form in the filter chip.
- Invalid or missing required dates show error text below the field and keep form submission disabled while the error remains.
- Related components: [`app.component.filter-selector`](../../application/components/filter-selector.component.md#filter-selector), [`app.component.interval-timeline`](../../application/components/interval-timeline.component.md#interval-timeline).
