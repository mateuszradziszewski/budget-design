# Bank Account Record

- ID: `penpot.budget.bank-account-record`
- File: Budget
- File ID: missing
- Penpot Page: Screens/Bank Account Record
- Page ID: missing

## Overview

The Bank Account Record page contains the reconstructed baseline for the Budget application's Bank Account creation screen ([`app.screen.accounts.record`](../../../inventory/application/screens/accounts/record/accounts-record.screen.md#accounts-record)) in all four documented states across the desktop, tablet, and mobile viewports: Default, Validation Error, Submitting, and Creation Failure. It reproduces the application shell with Bank Accounts as the active navigation item, the "Dashboard / Bank Accounts" breadcrumb, the "Bank Accounts" page title and the "New bank account" page heading, and the single-column form with the Account number, Name, Description, Currency (Polski złoty) and Opened at fields above the Save button. The Validation Error frames add the inline error messages and red field states, the Submitting frames show the filled form with the Save button in its loading state, and the Creation Failure frames show the filled form with an enabled Save button and the "Could not create bank account" snackbar. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
