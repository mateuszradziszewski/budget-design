# Wallets List

- ID: `app.screen.wallets.list`
- Purpose: Displays the user's wallets with currency and usage status. Each row links to wallet settings; the Add new action opens the wallet record form.
- Layout: [`app.layout.main`](../../../layouts/main.layout.md#main-layout)
- States: Default, Empty, Loading, Filtered No Results, Filter Builder Open

## Penpot Reference

Penpot reference file: [penpot.budget.wallets-list](../../../../../penpot/budget/screens/wallets-list.penpot.md#wallets-list)

## States

| State | Reached When | Visible Content and Copy | Controls and Regions |
|---|---|---|---|
| **Default** | When wallets exist. | The content area shows the "Add new" list action, the filter selector bar, and the wallet rows. Each row contains an avatar with a wallet icon, the wallet name as primary text, the currency display name as secondary text, and a status chip ("In use" or "Not in use"), with dividers between rows. Below the list is a right-aligned pagination area with the "Items per page" selector (options 3, 10, 25, 50; default 10) and, when there is more than one page, page navigation controls. | "Add new" list action; filter selector bar; selectable wallet rows; "Items per page" selector and page navigation controls when applicable. |
| **Empty** | When no wallets exist. | The content area shows a centered empty state with a list icon, the title "No wallets found", and the message "Get started by adding your first wallet." The list action, filter bar, rows, and pagination are not shown. | Contained "Add new wallet" button with an add icon. |
| **Loading** | Before the initial list response arrives or while a page is loading. | The list area shows rounded skeleton rows: five before the initial response, or a count matching the current page size while a page is loading. | None; list rows and pagination are not shown yet. |
| **Filtered No Results** | When filters match no wallets. | The list action and filter bar remain visible, and the list area shows the default not-found state: the title "No items found" and the message "Get started by adding your first item." | List action and filter bar remain usable; the pagination area remains rendered below the list area. |
| **Filter Builder Open** | Clicking the "Add filter" chip in the filter bar. | An anchored popover builds a filter in three stages: Property (search field with placeholder "Search properties...", heading "Property", options Search, Currency), Operator (search field with placeholder "Search operators...", heading "Operator", options based on the selected property type), and Value (property-specific input). Completing the value adds a removable filter chip to the filter bar (for example `Search: contains "cash"`) and closes the popover; while filters exist, the filter bar also shows a "Clear all" chip. | "Add filter" chip; property and operator search fields and option lists; property-specific value input; removable filter chips; "Clear all" chip. |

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
| **Default** | [Wallets list - default desktop](./wallets-list.screenshot-desktop.png) | [Wallets list - default tablet](./wallets-list.screenshot-tablet.png) | [Wallets list - default mobile](./wallets-list.screenshot-mobile.png) |
| **Empty** | [Wallets list - empty desktop](./wallets-list.empty.screenshot-desktop.png) | [Wallets list - empty tablet](./wallets-list.empty.screenshot-tablet.png) | [Wallets list - empty mobile](./wallets-list.empty.screenshot-mobile.png) |
| **Loading** | [Wallets list - loading desktop](./wallets-list.loading.screenshot-desktop.png) | [Wallets list - loading tablet](./wallets-list.loading.screenshot-tablet.png) | [Wallets list - loading mobile](./wallets-list.loading.screenshot-mobile.png) |
| **Filtered No Results** | [Wallets list - filtered no results desktop](./wallets-list.filtered-no-results.screenshot-desktop.png) | [Wallets list - filtered no results tablet](./wallets-list.filtered-no-results.screenshot-tablet.png) | [Wallets list - filtered no results mobile](./wallets-list.filtered-no-results.screenshot-mobile.png) |
| **Filter Builder Open** | [Wallets list - filter builder open desktop](./wallets-list.filter-builder-open.screenshot-desktop.png) | [Wallets list - filter builder open tablet](./wallets-list.filter-builder-open.screenshot-tablet.png) | [Wallets list - filter builder open mobile](./wallets-list.filter-builder-open.screenshot-mobile.png) |

## Interactions

- Create wallet: click "Add new" in the list header or "Add new wallet" in the empty state → [`app.flow.wallets.create`](../../../flows/wallets/wallets-create.flow.md#create-wallet)
- Filter wallets: use the filter selector → [`app.flow.wallets.filter-list`](../../../flows/wallets/wallets-filter-list.flow.md#filter-wallets-list)
- Paginate wallets: change "Items per page" or select a page → [`app.flow.wallets.paginate-list`](../../../flows/wallets/wallets-paginate-list.flow.md#paginate-wallets-list)
- Navigate to settings: click a wallet row → [`app.screen.wallets.settings`](../settings/wallets-settings.screen.md#wallets-settings)
