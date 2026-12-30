# Wallet Settings

- ID: `penpot.budget.wallet-settings`
- File: Budget
- File ID: missing
- Penpot Page: Screens/Wallet Settings
- Page ID: missing

## Overview

The Wallet Settings page contains the reconstructed baseline for the Budget application's wallet settings screen ([`app.screen.wallets.settings`](../../../inventory/application/screens/wallets/settings/wallets-settings.screen.md#wallets-settings)) in all eight documented states across the desktop, tablet, and mobile viewports: Default (In use or Not in use), Loading, Error, Validation Error, Confirmation Dialog Open, Currency Editing Enabled, Timeline Editing Enabled, and Operation Failure. It reproduces the application shell with Wallets as the active navigation item, the "Dashboard / Wallets" breadcrumb, the "Wallets" page title and the "Wallet Settings" page heading, the "Everyday Wallet" name line with its "In use" status chip, and the stacked "Name", "Currency", "Usage Timeline" and "Danger Zone" cards with their fields, disabled or enabled Save buttons, Change currency / Change timeline / Remove Wallet actions and the interval timeline view and editor. The Validation Error frames add the inline Name error with the shifted lower cards; the Confirmation Dialog Open frames add the modal "Confirm Currency Change" dialog over a dimmed screen; the Currency Editing Enabled frames replace the Change currency action with a disabled Save button and enable the currency select; the Timeline Editing Enabled frames show the scrolled content with the enabled interval editor, delete control, Add Interval button and disabled Save button; the Operation Failure frames show the renamed wallet, enabled Save button and the "Could not correct wallet name" error snackbar. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
