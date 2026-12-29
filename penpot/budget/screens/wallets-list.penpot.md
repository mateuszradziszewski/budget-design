# Wallets List

- ID: `penpot.budget.wallets-list`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Screens/Wallets List
- Page ID: `6ea30e08-0bfe-806f-8009-2adedc535f9b`

## Overview

The Wallets List page contains the reconstructed baseline for the Budget application's wallets list screen ([`app.screen.wallets.list`](../../../inventory/application/screens/wallets/list/wallets-list.screen.md#wallets-list)) in all five documented states across the desktop, tablet, and mobile viewports: Default, Empty, Loading, Filtered No Results, and Filter Builder Open. It reproduces the application shell with Wallets as the active navigation item, the "Dashboard / Wallets" breadcrumb, the "Wallets" page title and the list content: the "Add new" list action, the filter selector bar, and the wallet rows (each with an avatar showing the wallet icon, the wallet name, the currency display name, and an "In use" or "Not in use" status chip) followed by the right-aligned pagination area with its "Items per page" selector. The Empty frames show the centered empty state with the list icon, "No wallets found", "Get started by adding your first wallet." and the "Add new wallet" button. The Loading frames show the five rounded skeleton rows. The Filtered No Results frames show the applied `Search: contains "NoSuchWallet"` chip and the "No items found" state with its pagination. The Filter Builder Open frames show the open property stage of the filter builder ("Search properties...", heading "Property", options "Search" and "Currency") over the list. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `dac4a2ce-d144-806e-8009-2af03679367b` | `app.screen.wallets.list-desktop` | Desktop viewport, Default: expanded sidebar with Wallets active, "Dashboard / Wallets" breadcrumb and "Wallets" title, ADD NEW action, filter bar with Add filter chip, three wallet rows (Everyday Wallet / Polski złoty / In use; Savings Pot / Dolar amerykański / In use; Travel Fund / Euro / Not in use) with dividers between rows, and the Items per page selector (10) directly below the rows. |
| `dac4a2ce-d144-806e-8009-2af0499dfed7` | `app.screen.wallets.list-tablet` | Tablet viewport, Default: icon-rail shell with the Wallets icon active and the same list at the narrower content width. |
| `dac4a2ce-d144-806e-8009-2af12f0e6154` | `app.screen.wallets.list-mobile` | Mobile viewport, Default: app-bar-only shell, "Dashboard / Wallets" breadcrumb and "Wallets" title, ADD NEW action, filter bar, the three wallet rows and the Items per page selector below them. |
| `dac4a2ce-d144-806e-8009-2af2c56c9345` | `app.screen.wallets.list.empty-desktop` | Desktop viewport, Empty: centered empty state with the list icon, "No wallets found", "Get started by adding your first wallet." and the contained "ADD NEW WALLET" button; list action, filter bar, rows and pagination are not shown. |
| `dac4a2ce-d144-806e-8009-2af334f95e33` | `app.screen.wallets.list.empty-tablet` | Tablet viewport, Empty: icon-rail shell with the centered empty state and Add new wallet button. |
| `709cc61f-d2ad-8095-8009-2b7e01d91069` | `app.screen.wallets.list.empty-mobile` | Mobile viewport, Empty: app-bar-only shell with the centered empty state and Add new wallet button. |
| `709cc61f-d2ad-8095-8009-2b7e3ee10247` | `app.screen.wallets.list.loading-desktop` | Desktop viewport, Loading: five rounded skeleton rows in the list area; rows and pagination are not shown. |
| `709cc61f-d2ad-8095-8009-2b7e445799a4` | `app.screen.wallets.list.loading-tablet` | Tablet viewport, Loading: icon-rail shell with five rounded skeleton rows. |
| `709cc61f-d2ad-8095-8009-2b7e4964b1a5` | `app.screen.wallets.list.loading-mobile` | Mobile viewport, Loading: app-bar-only shell with five rounded skeleton rows. |
| `709cc61f-d2ad-8095-8009-2b7e7136c389` | `app.screen.wallets.list.filtered-no-results-desktop` | Desktop viewport, Filtered No Results: ADD NEW and filter bar remain, with the applied query chip `Search: contains "NoSuchWallet"`, its delete icon, Add filter and Clear all chips, the centered "No items found" state with its icon and message, and the Items per page selector below. |
| `709cc61f-d2ad-8095-8009-2b7e778ee1ad` | `app.screen.wallets.list.filtered-no-results-tablet` | Tablet viewport, Filtered No Results: icon-rail shell with the applied query chip, Clear all chip and the No items found state. |
| `709cc61f-d2ad-8095-8009-2b7e7d095bba` | `app.screen.wallets.list.filtered-no-results-mobile` | Mobile viewport, Filtered No Results: app-bar-only shell with the query chip, Add filter and Clear all chips, the No items found state and the pagination selector. |
| `709cc61f-d2ad-8095-8009-2b7ea7ecd3d9` | `app.screen.wallets.list.filter-builder-open-desktop` | Desktop viewport, Filter Builder Open: the filter bar shows the partial "Select property..." chip and Add filter chip with the open popover below (Search properties... field, Property heading, Search highlighted and Currency), over the list rows and pagination. |
| `9447d75e-94b3-8061-8009-2b83fe4ccb43` | `app.screen.wallets.list.filter-builder-open-tablet` | Tablet viewport, Filter Builder Open: icon-rail shell with the open property stage popover over the list. |
| `9447d75e-94b3-8061-8009-2b840cc0f0b3` | `app.screen.wallets.list.filter-builder-open-mobile` | Mobile viewport, Filter Builder Open: app-bar-only shell with the property stage popover over the list. |
