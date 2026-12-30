# Interval Timeline

- ID: `app.component.interval-timeline`
- Source: Custom
- Purpose: Displays and edits a sequence of date intervals for wallet usage timelines and expense category applicability timelines.

## Structure

| Element | Description |
|---|---|
| Timeline view | Horizontal timeline band with an infinite-past edge, an infinite-future edge, coloured interval bars, and a date axis below. |
| Interval bar | Coloured bar labelled with its interval label; unbounded intervals extend to the corresponding edge of the timeline. |
| Date axis | Shows "-∞" at the left, the timeline start and end dates in `DD-MM-YYYY` format, and "+∞" at the right. |
| Interval editor | Stacked interval cards. Each card shows a colour dot matching its timeline bar, the interval label, and "Start Date (Optional)" and "End Date (Optional)" date fields. |
| Interval actions | A delete control on each interval card and an "Add Interval" button below the cards; both are hidden while the editor is in its disabled read-only state. |

## Variants

| Variant | Description |
|---|---|
| Default | Horizontal timeline view with a date axis and an interval editor. |

## States

| State | Reached When | Description |
|---|---|---|
| Editing Enabled | Timeline editing is active. | Shows interval cards with enabled date fields, per-interval delete controls, and an "Add Interval" button; the timeline view updates as values change. |
| Read-only Disabled | The editor is disabled. | Shows interval cards with disabled date fields; delete controls and the "Add Interval" button are hidden. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Editing Enabled | — | — | — |
| Default | Read-only Disabled | — | — | — |

## Components

- [`mui.component.button`](../../design_system/3rd_party/mui/button.component.md#button)
- [`mui.component.date-time`](../../design_system/3rd_party/mui/date-time.component.md#date-time)
- [`mui.component.typography`](../../design_system/3rd_party/mui/typography.component.md#typography)

## Behavior

- The view places interval bars along a time axis bounded by the earliest and latest finite interval dates. Intervals with no start or no end extend to the corresponding infinite edge.
- When no interval has a finite date, the axis spans the current month. When the finite boundary dates do not form a proper start/end bracket, the axis expands to the enclosing day, month, or year.
- Overlapping intervals are placed on separate rows so each bar remains visible.
- Default interval labels are `Interval N`. Wallet settings use `Usage interval N`, saved category applicability uses `Applicability interval N`, and the new-category form uses the default `Interval N` labels.
- The timeline view updates as interval values change when the view and editor are shown together.
- Clicking an interval bar invokes the context action for that interval. In wallet settings and the category editor, it scrolls the matching interval card into view and highlights that card for 2 seconds. This works even while the editor is disabled.
- When the editor is disabled, its date fields are disabled and the delete controls and "Add Interval" button are not shown.
- "Add Interval" appends an interval with no start date and no end date.
- At least one interval is always kept: clicking the delete control when only one interval remains has no effect. With two or more intervals, deleting removes the corresponding interval card and timeline bar.
- Validation belongs to the enclosing form. Messages defined for interval validation are "At least one interval is required", "End date must be after start date", "Intervals cannot overlap", and "Intervals must be in chronological order".
