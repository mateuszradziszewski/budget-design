# Bank Accounts List

- ID: `penpot.budget.bank-accounts-list`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Screens/Bank Accounts List
- Page ID: `cadf1b11-0513-80dd-8009-2ab4ff401d3d`

## Overview

The Bank Accounts List page contains the reconstructed baseline for the Budget application's Bank Accounts list screen ([`app.screen.accounts.list`](../../../inventory/application/screens/accounts/list/accounts-list.screen.md#accounts-list)) in all five documented states across the desktop, tablet, and mobile viewports: Default, Empty, Loading, Filtered No Results, and Filter Builder Open. It reproduces the application shell with Bank Accounts as the active navigation item (expanded sidebar on desktop, icon-only rail on tablet, no persistent sidebar on mobile), the "Dashboard / Bank Accounts" breadcrumb, the "Bank Accounts" page title, the "ADD NEW" list action, the filter selector bar, the account rows with account icon avatar, name, currency display name and "Open"/"Closed" status chip, and the "Items per page" pagination select, together with the centered empty state, the loading skeleton rows, the filtered no-results block, and the anchored filter builder popover. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `cadf1b11-0513-80dd-8009-2ab8498311bf` | `app.screen.accounts.list-desktop` | Desktop viewport, Default: app bar, expanded sidebar with active Bank Accounts, breadcrumb and page title, "ADD NEW" action, filter selector bar, six account rows with avatar, name, currency and status chip, and the "Items per page" select showing 10. |
| `cadf1b11-0513-80dd-8009-2abd647d3e30` | `app.screen.accounts.list-tablet` | Tablet viewport, Default: app bar, icon-only sidebar rail with active Bank Accounts highlight, breadcrumb and page title, "ADD NEW" action, filter selector bar, six account rows and the "Items per page" select showing 10. |
| `cadf1b11-0513-80dd-8009-2abd68948486` | `app.screen.accounts.list-mobile` | Mobile viewport, Default: app bar only (no persistent sidebar), breadcrumb and page title, "ADD NEW" action, filter selector bar, six account rows and the "Items per page" select showing 10. |
| `cadf1b11-0513-80dd-8009-2abe174a1aac` | `app.screen.accounts.list.empty-desktop` | Desktop viewport, Empty: shell with active Bank Accounts and page title, followed by the centered empty state (list icon, "No bank accounts found", "Get started by adding your first bank account.", "ADD NEW BANK ACCOUNT" button); list action, filter bar, rows and pagination are not shown. |
| `cadf1b11-0513-80dd-8009-2abe19f5cdbe` | `app.screen.accounts.list.empty-tablet` | Tablet viewport, Empty: icon-rail shell and the centered empty state with the "ADD NEW BANK ACCOUNT" button. |
| `cadf1b11-0513-80dd-8009-2abe1c3369af` | `app.screen.accounts.list.empty-mobile` | Mobile viewport, Empty: app-bar-only shell and the centered empty state with the "ADD NEW BANK ACCOUNT" button. |
| `cadf1b11-0513-80dd-8009-2abe1de26692` | `app.screen.accounts.list.loading-desktop` | Desktop viewport, Loading: shell with active Bank Accounts and page title, followed by five rounded skeleton rows; list action, filter bar, rows and pagination are not shown. |
| `cadf1b11-0513-80dd-8009-2abe20670da4` | `app.screen.accounts.list.loading-tablet` | Tablet viewport, Loading: icon-rail shell and page title followed by five rounded skeleton rows. |
| `cadf1b11-0513-80dd-8009-2abe2241444b` | `app.screen.accounts.list.loading-mobile` | Mobile viewport, Loading: app-bar-only shell and page title followed by five rounded skeleton rows. |
| `6ea30e08-0bfe-806f-8009-2ad6abf34ad6` | `app.screen.accounts.list.filtered-no-results-desktop` | Desktop viewport, Filtered No Results: "ADD NEW" and the filter bar showing the query chip "Search: contains \"NoSuchAccount\"" with its delete icon, the "Add filter" chip and the outlined "Clear all" chip; the list area shows the not-found icon, "No items found" and "Get started by adding your first item"; the pagination select remains rendered below the list area. |
| `6ea30e08-0bfe-806f-8009-2ad6b53c9e7d` | `app.screen.accounts.list.filtered-no-results-tablet` | Tablet viewport, Filtered No Results: icon-rail shell, filter bar with the query chip, "Add filter" and "Clear all" chips, the centered not-found block, and the pagination select below it. |
| `6ea30e08-0bfe-806f-8009-2ad6bdf3c419` | `app.screen.accounts.list.filtered-no-results-mobile` | Mobile viewport, Filtered No Results: taller two-row filter bar (query chip on the first row, "Add filter" and "Clear all" on the second, search icon vertically centered), the centered not-found block, and the pagination select below it. |
| `6ea30e08-0bfe-806f-8009-2ad6af5ca668` | `app.screen.accounts.list.filter-builder-open-desktop` | Desktop viewport, Filter Builder Open: default content behind the anchored filter builder popover showing the "Search properties..." field, the "Property" stage heading and the Search (highlighted), Currency and Closed at options; the filter bar shows the "Select property..." chip next to "Add filter". |
| `6ea30e08-0bfe-806f-8009-2ad6b852082b` | `app.screen.accounts.list.filter-builder-open-tablet` | Tablet viewport, Filter Builder Open: default content with the filter bar showing "Select property..." and "Add filter", and the anchored popover with the search field, "Property" heading and the three property options. |
| `6ea30e08-0bfe-806f-8009-2ad6c0591d2c` | `app.screen.accounts.list.filter-builder-open-mobile` | Mobile viewport, Filter Builder Open: mobile filter bar showing "Select property..." and "Add filter", and the anchored popover with the search field, "Property" heading and the three property options over the list. |
