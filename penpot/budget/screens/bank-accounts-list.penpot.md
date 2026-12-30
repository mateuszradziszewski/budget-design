# Bank Accounts List

- ID: `penpot.budget.bank-accounts-list`
- File: Budget
- File ID: missing
- Penpot Page: Screens/Bank Accounts List
- Page ID: missing

## Overview

The Bank Accounts List page contains the reconstructed baseline for the Budget application's Bank Accounts list screen ([`app.screen.accounts.list`](../../../inventory/application/screens/accounts/list/accounts-list.screen.md#accounts-list)) in all five documented states across the desktop, tablet, and mobile viewports: Default, Empty, Loading, Filtered No Results, and Filter Builder Open. It reproduces the application shell with Bank Accounts as the active navigation item (expanded sidebar on desktop, icon-only rail on tablet, no persistent sidebar on mobile), the "Dashboard / Bank Accounts" breadcrumb, the "Bank Accounts" page title, the "ADD NEW" list action, the filter selector bar, the account rows with account icon avatar, name, currency display name and "Open"/"Closed" status chip, and the "Items per page" pagination select, together with the centered empty state, the loading skeleton rows, the filtered no-results block, and the anchored filter builder popover. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
