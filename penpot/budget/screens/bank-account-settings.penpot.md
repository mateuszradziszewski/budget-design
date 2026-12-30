# Bank Account Settings

- ID: `penpot.budget.bank-account-settings`
- File: Budget
- File ID: missing
- Penpot Page: Screens/Bank Account Settings
- Page ID: missing

## Overview

The Bank Account Settings page contains the reconstructed baseline for the Budget application's Bank Account settings screen ([`app.screen.accounts.settings`](../../../inventory/application/screens/accounts/settings/accounts-settings.screen.md#accounts-settings)) in all eight documented states across the desktop, tablet, and mobile viewports: Default (Open or Closed), Loading, Error, Validation Error, Confirmation Dialog Open, Currency Editing Enabled, Close Date Enabled, and Operation Failure. It reproduces the application shell with Bank Accounts as the active navigation item, the "Dashboard / Bank Accounts" breadcrumb, the "Bank Accounts" page title and the "Bank Account Settings" page heading, the account number line with its "Open" status chip, and the stacked "Name and description", "Currency", divider and "Timeline" sections with their fields, disabled or enabled Save buttons and Change currency / Close account actions. The Confirmation Dialog Open frames add the modal currency-change dialog over a dimmed screen; the Close Date Enabled frames reproduce the evidence: on desktop the content is scrolled (app bar and sidebar fixed) with the Close Date field and its icon enabled and the timeline Save button in place of Close account, on tablet the full page is visible with the same substitutions, and on mobile the content is scrolled with the same substitutions; the Operation Failure frames show the renamed account with an enabled Save button and the error snackbar. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
