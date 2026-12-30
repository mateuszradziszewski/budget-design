# Filter Selector

- ID: `app.component.filter-selector`
- Source: Custom
- Purpose: Filter bar and step-by-step filter builder used by the accounts and wallets list screens.

## Structure

| Element | Description |
|---|---|
| Filter bar | Full-width outlined bar with a leading search icon and a wrapping row of chips. |
| Applied filter chip | Removable chip labelled `<Property>: <operator> "<value>"`; enum values use display names (for example `Currency: equals "Euro"`). |
| Partial filter chip | Outlined, small, non-removable chip describing the filter being built: `Select property...`, then `<Property>: ???`, then `<Property>: <operator> ???`. |
| Add filter chip | Primary chip with an add icon labelled "Add filter"; opens the builder. |
| Clear all chip | Outlined primary chip with a clear icon labelled "Clear all"; shown only while at least one filter is applied. |
| Property stage | Search field with placeholder "Search properties...", heading "Property", and a list of properties. |
| Operator stage | Search field with placeholder "Search operators...", heading "Operator", and a list of operators. |
| Value stage | Property-specific value control: text field, enum option list, or date picker. |

Supported list properties:

| List | Property | Type | Value options |
|---|---|---|---|
| Accounts and wallets | Search | Text | Free-form text |
| Accounts and wallets | Currency | Enum | Polski złoty, Dolar amerykański, Euro |
| Accounts only | Closed at | Date | Calendar date selection |

## Variants

| Variant | Description |
|---|---|
| Default | Filter bar with a leading search icon and a wrapping row of chips. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | No filters are applied and the builder is closed. | Shows the filter bar with the "Add filter" chip. |
| Filter Builder Open | Clicking "Add filter". | Shows the builder popover advancing through Property, Operator, and Value stages; a partial filter chip shows progress. |
| Filters Applied | At least one filter has been completed. | Shows applied filter chips and a "Clear all" chip alongside the "Add filter" chip. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Default | — | — | — |
| Default | Filter Builder Open | — | — | — |
| Default | Filters Applied | — | — | — |

## Components

- [`mui.component.chip`](../../design_system/3rd_party/mui/chip.component.md#chip)
- [`mui.component.popover`](../../design_system/3rd_party/mui/popover.component.md#popover)
- [`mui.component.text-field`](../../design_system/3rd_party/mui/text-field.component.md#text-field)
- [`mui.component.list-item`](../../design_system/3rd_party/mui/list-item.component.md#list-item)
- [`mui.component.date-time`](../../design_system/3rd_party/mui/date-time.component.md#date-time)

## Behavior

- Clicking "Add filter" opens the builder below the filter bar and starts a partial filter.
- The builder advances through Property → Operator → Value. Selecting a property shows its operators; selecting an operator shows the value control.
- The builder lists all operators for the selected property type. Operators not currently allowed are shown disabled and sorted after the available ones.

| Property type | Operators |
|---|---|
| Text | equals, not equals, contains, starts with, ends with |
| Enum | equals, not equals |
| Date | equals, not equals, less than, less than or equal, greater than, greater than or equal |

- An existing `equals` filter for a property makes that property unavailable for another filter and sorts it after the available properties. For enum properties, an existing `equals` filter also limits the available operators to `not equals`.
- Property and operator lists are filtered as the user types, case-insensitively. Arrow Up and Arrow Down move through available options, wrapping and skipping disabled options; Enter selects the highlighted available option. The search field receives focus when the stage opens.
- Text values are accepted with Enter. Leading and trailing whitespace is trimmed, and an empty or whitespace-only value is ignored. There is no submit button in the value stage.
- Enum values are filtered by display name and complete the filter immediately when clicked or chosen with Enter. The enum value list has the placeholder "Search..." and the property display name as its heading.
- Date values use a date picker under the property display name. Choosing a date completes the filter immediately; the date value is stored and shown in `YYYY-MM-DD` form.
- Completing a filter appends its chip, clears the partial chip, closes the builder, and immediately updates the list.
- Clicking a chip's delete icon removes that filter. "Clear all" removes every applied filter. Changing filters returns the list to its first page.
- Clicking outside the builder or dismissing the popover closes it and discards an incomplete partial filter without changing applied filters.
