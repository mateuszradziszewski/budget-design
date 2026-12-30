# Wallet Record

- ID: `penpot.budget.wallet-record`
- File: Budget
- File ID: missing
- Penpot Page: Screens/Wallet Record
- Page ID: missing

## Overview

The Wallet Record page contains the reconstructed baseline for the Budget application's new-wallet creation screen ([`app.screen.wallets.record`](../../../inventory/application/screens/wallets/record/wallets-record.screen.md#wallets-record)) in all five documented states across the desktop, tablet, and mobile viewports: Default, Validation Error, Submitting, Unavailable Currency, and Creation Failure. It reproduces the application shell with Wallets as the active navigation item, the "Dashboard / Wallets" breadcrumb, the "Wallets" page title and the "New wallet" page heading, the "General information" card with its Name and Currency fields, the "Usage timeline" card with the interval timeline view (full-width interval bar with shaded infinite edges), the interval editor with Start/End Date fields, delete control and Add Interval button, and the disabled Save button below the cards. The Validation Error frames add the error alert above the cards, the inline Name error and the shifted cards; the Submitting frames show the filled Name, Currency and interval values with the loading Save button; the Unavailable Currency frames show the open currency option list with the taken currencies disabled; the Creation Failure frames show the filled form with the "Could not create wallet" error snackbar. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
