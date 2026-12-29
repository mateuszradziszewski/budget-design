# List Empty State

- ID: `app.component.list-empty-state`
- Source: Custom
- Purpose: Full-area empty list call to action and inline no-results state for filtered lists.
- Composed components: [`mui.component.typography`](../../3rd_party/mui/typography.component.md#typography), [`mui.component.button`](../../3rd_party/mui/button.component.md#button)

## Penpot Reference

Penpot reference file: [penpot.budget.list-empty-state](../../../penpot/budget/components/list-empty-state.penpot.md#list-empty-state)

## Structure

| Element | Description |
|---|---|
| Empty list call to action | Centered list icon, title, message, and an optional contained primary button with an add icon. |
| Filtered no-results state | Centered list icon, title, and message with no action button. |

Observed copy:

| Context | Title | Message | Action |
|---|---|---|---|
| Accounts with no accounts | "No bank accounts found" | "Get started by adding your first bank account." | "Add new bank account" |
| Wallets with no wallets | "No wallets found" | "Get started by adding your first wallet." | "Add new wallet" |
| Filtered accounts or wallets with no matches | "No items found" | "Get started by adding your first item" | None |

## Behavior

- When the unfiltered list contains no items, the empty list call to action replaces the entire list content: the list action, filter selector, rows, and pagination footer are hidden. Its button navigates to the screen for creating the corresponding account or wallet.
- When the unfiltered list has items but active filters match none, the list action and filter selector stay visible, and the no-results state replaces the rows. The pagination footer remains below it, and no call-to-action button is shown.
- Changing or clearing filters re-runs the list and replaces the no-results state with matching rows when results exist.
- During the initial list load or when the empty list call to action is shown, this state occupies the list content area instead of the toolbar and footer layout.
