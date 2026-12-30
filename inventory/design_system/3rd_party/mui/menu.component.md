# Menu

- ID: `mui.component.menu`
- Source: MUI
- Purpose: Dropdown option items used inside select controls.

## Structure

| Element | Description |
|---|---|
| Option item | Selectable value row shown in currency, taxonomy group, and items-per-page dropdowns. |
| Disabled option | Option row that cannot be selected, used while wallet currencies load or when a currency is already associated with another wallet. |

## Variants

| Variant | Description |
|---|---|
| Currency Option | Currency option item shown in currency selectors on account, wallet, and record forms. |
| Taxonomy Group Option | Group option item shown in category creation and category editing forms. |
| Page Size Option | Numeric option item shown in the items-per-page selector in list footers. |
| Disabled Option | Non-selectable option item used for loading currency options and currencies already associated with another wallet. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | The option is selectable. | Renders the option value in the dropdown. |
| Disabled | The option is loading or unavailable for the current selection. | Renders the option dimmed and not selectable. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Currency Option | Default | — | — | — |
| Currency Option | Disabled | — | — | — |
| Taxonomy Group Option | Default | — | — | — |
| Taxonomy Group Option | Disabled | — | — | — |
| Page Size Option | Default | — | — | — |
| Page Size Option | Disabled | — | — | — |
| Disabled Option | Default | — | — | — |
| Disabled Option | Disabled | — | — | — |

## Behavior

- Options appear inside select controls rather than standalone dropdown menus; see [`mui.component.select`](./select.component.md#select).
- Currency options show currency display names; options already associated with another wallet are disabled and labelled "(already taken)", and a disabled "Loading currencies..." option is shown while wallet currencies load.
- Taxonomy group options show group names in category creation and editing forms.
- The items-per-page dropdown shows the numeric options 3, 10, 25, and 50.
