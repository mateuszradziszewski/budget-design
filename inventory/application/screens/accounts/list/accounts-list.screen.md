# Accounts List

- ID: `app.screen.accounts.list`
- Purpose: Displays the user's bank accounts with currency and open/closed status. Each row links to the account settings screen; the Add new action opens the account record form.
- Layout: [`app.layout.main`](../../../layouts/main.layout.md#main-layout)
- States: Default, Empty, Loading, Filtered No Results, Filter Builder Open

## Penpot Reference

Penpot reference file: [penpot.budget.bank-accounts-list](../../../../../penpot/budget/screens/bank-accounts-list.penpot.md#bank-accounts-list)

## States

| State | Reached When | Visible Content and Copy | Controls and Regions |
|---|---|---|---|
| **Default** | When accounts exist. | The content area shows the "Add new" list action, the filter selector bar, and the account rows. Each row contains an avatar with an account icon, the account name as primary text, the currency display name as secondary text, and a status chip ("Open" or "Closed"), with dividers between rows. Below the list is a right-aligned pagination area with the "Items per page" selector (options 3, 10, 25, 50; default 10) and, when there is more than one page, page navigation controls. | "Add new" list action; filter selector bar; selectable account rows; "Items per page" selector and page navigation controls when applicable. |
| **Empty** | When no bank accounts exist. | The content area shows a centered empty state with a list icon, the title "No bank accounts found", and the message "Get started by adding your first bank account." The list action, filter bar, rows, and pagination are not shown. | Contained "Add new bank account" button with an add icon. |
| **Loading** | Before the initial list response arrives or while a page is loading. | The list area shows rounded skeleton rows: five before the initial response, or a count matching the current page size while a page is loading. | None; list rows and pagination are not shown yet. |
| **Filtered No Results** | When filters match no accounts. | The list action and filter bar remain visible, and the list area shows the default not-found state: the title "No items found" and the message "Get started by adding your first item." | List action and filter bar remain usable; the pagination area remains rendered below the list area. |
| **Filter Builder Open** | Clicking the "Add filter" chip in the filter bar. | An anchored popover builds a filter in three stages: Property (search field with placeholder "Search properties...", heading "Property", options Search, Currency, Closed at), Operator (search field with placeholder "Search operators...", heading "Operator", options based on the selected property type), and Value (property-specific input). Completing the value adds a removable filter chip to the filter bar (for example `Currency: equals "Polski zloty"`) and closes the popover; while filters exist, the filter bar also shows a "Clear all" chip. | "Add filter" chip; property and operator search fields and option lists; property-specific value input; removable filter chips; "Clear all" chip. |

## Components

- [`app.component.filter-selector`](../../../components/filter-selector.component.md#filter-selector)
- [`app.component.list-pagination`](../../../components/list-pagination.component.md#list-pagination)
- [`app.component.list-empty-state`](../../../components/list-empty-state.component.md#list-empty-state)
- [`app.component.loading-skeletons`](../../../components/loading-skeletons.component.md#loading-skeletons)
- [`mui.component.typography`](../../../../3rd_party/mui/typography.component.md#typography)
- [`mui.component.button`](../../../../3rd_party/mui/button.component.md#button)
- [`mui.component.list-item`](../../../../3rd_party/mui/list-item.component.md#list-item)
- [`mui.component.chip`](../../../../3rd_party/mui/chip.component.md#chip)

## Screenshots

Every documented state must be captured at all configured viewport types (desktop, tablet, mobile). Captured screenshots are linked below; states not yet captured are marked accordingly.

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| **Default** | [Accounts list - default desktop](./accounts-list.screenshot-desktop.png) | [Accounts list - default tablet](./accounts-list.screenshot-tablet.png) | [Accounts list - default mobile](./accounts-list.screenshot-mobile.png) |
| **Empty** | [Accounts list - empty desktop](./accounts-list.empty.screenshot-desktop.png) | [Accounts list - empty tablet](./accounts-list.empty.screenshot-tablet.png) | [Accounts list - empty mobile](./accounts-list.empty.screenshot-mobile.png) |
| **Loading** | [Accounts list - loading desktop](./accounts-list.loading.screenshot-desktop.png) | [Accounts list - loading tablet](./accounts-list.loading.screenshot-tablet.png) | [Accounts list - loading mobile](./accounts-list.loading.screenshot-mobile.png) |
| **Filtered No Results** | [Accounts list - filtered no results desktop](./accounts-list.filtered-no-results.screenshot-desktop.png) | [Accounts list - filtered no results tablet](./accounts-list.filtered-no-results.screenshot-tablet.png) | [Accounts list - filtered no results mobile](./accounts-list.filtered-no-results.screenshot-mobile.png) |
| **Filter Builder Open** | [Accounts list - filter builder open desktop](./accounts-list.filter-builder-open.screenshot-desktop.png) | [Accounts list - filter builder open tablet](./accounts-list.filter-builder-open.screenshot-tablet.png) | [Accounts list - filter builder open mobile](./accounts-list.filter-builder-open.screenshot-mobile.png) |

## Interactions

- Create account: click "Add new" in the list header or "Add new bank account" in the empty state → [`app.flow.accounts.create`](../../../flows/accounts/accounts-create.flow.md#create-account)
- Filter accounts: use the filter selector → [`app.flow.accounts.filter-list`](../../../flows/accounts/accounts-filter-list.flow.md#filter-accounts-list)
- Paginate accounts: change "Items per page" or select a page → [`app.flow.accounts.paginate-list`](../../../flows/accounts/accounts-paginate-list.flow.md#paginate-accounts-list)
- Navigate to settings: click an account row → [`app.screen.accounts.settings`](../settings/accounts-settings.screen.md#accounts-settings)
