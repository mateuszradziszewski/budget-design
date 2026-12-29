# Bank Account Settings

- ID: `penpot.budget.bank-account-settings`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Screens/Bank Account Settings
- Page ID: `6ea30e08-0bfe-806f-8009-2ad760866772`

## Overview

The Bank Account Settings page contains the reconstructed baseline for the Budget application's Bank Account settings screen ([`app.screen.accounts.settings`](../../../inventory/application/screens/accounts/settings/accounts-settings.screen.md#accounts-settings)) in all eight documented states across the desktop, tablet, and mobile viewports: Default (Open or Closed), Loading, Error, Validation Error, Confirmation Dialog Open, Currency Editing Enabled, Close Date Enabled, and Operation Failure. It reproduces the application shell with Bank Accounts as the active navigation item, the "Dashboard / Bank Accounts" breadcrumb, the "Bank Accounts" page title and the "Bank Account Settings" page heading, the account number line with its "Open" status chip, and the stacked "Name and description", "Currency", divider and "Timeline" sections with their fields, disabled or enabled Save buttons and Change currency / Close account actions. The Confirmation Dialog Open frames add the modal currency-change dialog over a dimmed screen; the Close Date Enabled frames reproduce the evidence: on desktop the content is scrolled (app bar and sidebar fixed) with the Close Date field and its icon enabled and the timeline Save button in place of Close account, on tablet the full page is visible with the same substitutions, and on mobile the content is scrolled with the same substitutions; the Operation Failure frames show the renamed account with an enabled Save button and the error snackbar. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `6ea30e08-0bfe-806f-8009-2ad760f281b7` | `app.screen.accounts.settings-desktop` | Desktop viewport, Default (Open or Closed): heading, account number with "Open" chip, Name and description card with prefilled Name and Description and disabled Save, Currency card with Polski złoty select and Change currency button, divider, and the Timeline card (Current Status: Open, Open Date field with 15.01.2025, empty Close Date field) clipped at the viewport bottom. |
| `6ea30e08-0bfe-806f-8009-2ad76476ea4a` | `app.screen.accounts.settings-tablet` | Tablet viewport, Default: icon-rail shell and the same stacked cards at the narrower width, with the full Timeline card including Close account visible. |
| `6ea30e08-0bfe-806f-8009-2ad767a00a5a` | `app.screen.accounts.settings-mobile` | Mobile viewport, Default: app-bar-only shell, account number wrapping to two lines with the "Open" chip at the right, Name and description and Currency cards, divider and the top of the Timeline card clipped at the viewport bottom. |
| `6ea30e08-0bfe-806f-8009-2ad798791cbf` | `app.screen.accounts.settings.loading-desktop` | Desktop viewport, Loading: heading followed by the circular progress indicator and the "Loading bank account..." message; the settings cards are not shown. |
| `6ea30e08-0bfe-806f-8009-2ad79a71abbd` | `app.screen.accounts.settings.loading-tablet` | Tablet viewport, Loading: icon-rail shell, heading, progress indicator and "Loading bank account..." message. |
| `6ea30e08-0bfe-806f-8009-2ad79bdb9753` | `app.screen.accounts.settings.loading-mobile` | Mobile viewport, Loading: app-bar-only shell, heading, progress indicator and "Loading bank account..." message. |
| `6ea30e08-0bfe-806f-8009-2ad7a46b6746` | `app.screen.accounts.settings.error-desktop` | Desktop viewport, Error: heading followed by the error-coloured text "Failed to fetch bank account: Internal Server Error"; the settings cards are not shown. |
| `6ea30e08-0bfe-806f-8009-2ad7a61730ef` | `app.screen.accounts.settings.error-tablet` | Tablet viewport, Error: icon-rail shell, heading and the error-coloured load failure text. |
| `6ea30e08-0bfe-806f-8009-2ad7a75cfcf8` | `app.screen.accounts.settings.error-mobile` | Mobile viewport, Error: app-bar-only shell, heading and the error-coloured load failure text wrapped onto two lines. |
| `6ea30e08-0bfe-806f-8009-2ad7aff60428` | `app.screen.accounts.settings.validation-error-desktop` | Desktop viewport, Validation Error: Name field in error with "ab" and "Has to be at least 3 characters long", the Description label and its Save button shifted down, and the Currency and Timeline sections shifted accordingly; Save stays disabled. |
| `6ea30e08-0bfe-806f-8009-2ad7b3e97a04` | `app.screen.accounts.settings.validation-error-tablet` | Tablet viewport, Validation Error: icon-rail shell and the same inline Name error with the shifted Description, Currency and Timeline content. |
| `6ea30e08-0bfe-806f-8009-2ad7b7dbb6a9` | `app.screen.accounts.settings.validation-error-mobile` | Mobile viewport, Validation Error: app-bar-only shell, two-line account number, and the Name field error above the remaining cards shifted down. |
| `6ea30e08-0bfe-806f-8009-2ad7c3501419` | `app.screen.accounts.settings.confirmation-dialog-open-desktop` | Desktop viewport, Confirmation Dialog Open: dimmed default settings screen behind the modal "Confirm Currency Change" dialog with its message, Cancel action and red Change Currency confirm button. |
| `6ea30e08-0bfe-806f-8009-2ad7c7f21217` | `app.screen.accounts.settings.confirmation-dialog-open-tablet` | Tablet viewport, Confirmation Dialog Open: dimmed default tablet screen behind the modal Confirm Currency Change dialog. |
| `6ea30e08-0bfe-806f-8009-2ad7ccd671ba` | `app.screen.accounts.settings.confirmation-dialog-open-mobile` | Mobile viewport, Confirmation Dialog Open: dimmed default mobile screen behind the narrow modal Confirm Currency Change dialog with the message wrapped across four lines and the Cancel / Change Currency actions. |
| `6ea30e08-0bfe-806f-8009-2ad7d9238eb8` | `app.screen.accounts.settings.currency-editing-enabled-desktop` | Desktop viewport, Currency Editing Enabled: default layout with the Currency card action replaced by a disabled Save button; remaining cards unchanged. |
| `6ea30e08-0bfe-806f-8009-2ad7de0c0dc1` | `app.screen.accounts.settings.currency-editing-enabled-tablet` | Tablet viewport, Currency Editing Enabled: icon-rail shell with the disabled Save button in the Currency card. |
| `6ea30e08-0bfe-806f-8009-2ad7e2bc6fcb` | `app.screen.accounts.settings.currency-editing-enabled-mobile` | Mobile viewport, Currency Editing Enabled: app-bar-only shell with the disabled Save button in the Currency card. |
| `6ea30e08-0bfe-806f-8009-2ad7eefe87a9` | `app.screen.accounts.settings.close-date-enabled-desktop` | Desktop viewport, Close Date Enabled: content scrolled with the app bar and sidebar fixed, the Close Date field text and icon enabled (dark), and a disabled Save button in place of Close account. |
| `6ea30e08-0bfe-806f-8009-2ad7f419e4eb` | `app.screen.accounts.settings.close-date-enabled-tablet` | Tablet viewport, Close Date Enabled: full tablet layout with the Close Date field enabled and the disabled Save button in the Timeline card. |
| `6ea30e08-0bfe-806f-8009-2ad7f8dfe400` | `app.screen.accounts.settings.close-date-enabled-mobile` | Mobile viewport, Close Date Enabled: content scrolled with the app bar fixed, showing the Name, Currency and Timeline cards with the Close Date field enabled and the disabled Save button. |
| `6ea30e08-0bfe-806f-8009-2ad805a8073a` | `app.screen.accounts.settings.operation-failure-desktop` | Desktop viewport, Operation Failure: settings screen with the Name changed to "Everyday Checking Renamed", an enabled Save button and the error snackbar "Could not correct bank account name and description" with its icon and close action at the bottom left. |
| `6ea30e08-0bfe-806f-8009-2ad80b3e11ca` | `app.screen.accounts.settings.operation-failure-tablet` | Tablet viewport, Operation Failure: renamed account, enabled Save button and the error snackbar at the bottom left. |
| `6ea30e08-0bfe-806f-8009-2ad8109e5c7c` | `app.screen.accounts.settings.operation-failure-mobile` | Mobile viewport, Operation Failure: renamed account, enabled Save button and the two-line error snackbar at the bottom of the mobile screen. |
