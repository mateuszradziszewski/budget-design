# Wallets List

- ID: `penpot.budget.wallets-list`
- File: Budget
- File ID: missing
- Penpot Page: Screens/Wallets List
- Page ID: missing

## Overview

The Wallets List page contains the reconstructed baseline for the Budget application's wallets list screen ([`app.screen.wallets.list`](../../../inventory/application/screens/wallets/list/wallets-list.screen.md#wallets-list)) in all five documented states across the desktop, tablet, and mobile viewports: Default, Empty, Loading, Filtered No Results, and Filter Builder Open. It reproduces the application shell with Wallets as the active navigation item, the "Dashboard / Wallets" breadcrumb, the "Wallets" page title and the list content: the "Add new" list action, the filter selector bar, and the wallet rows (each with an avatar showing the wallet icon, the wallet name, the currency display name, and an "In use" or "Not in use" status chip) followed by the right-aligned pagination area with its "Items per page" selector. The Empty frames show the centered empty state with the list icon, "No wallets found", "Get started by adding your first wallet." and the "Add new wallet" button. The Loading frames show the five rounded skeleton rows. The Filtered No Results frames show the applied `Search: contains "NoSuchWallet"` chip and the "No items found" state with its pagination. The Filter Builder Open frames show the open property stage of the filter builder ("Search properties...", heading "Property", options "Search" and "Currency") over the list. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
