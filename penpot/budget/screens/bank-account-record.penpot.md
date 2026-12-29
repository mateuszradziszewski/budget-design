# Bank Account Record

- ID: `penpot.budget.bank-account-record`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Screens/Bank Account Record
- Page ID: `6ea30e08-0bfe-806f-8009-2ad87e6be73b`

## Overview

The Bank Account Record page contains the reconstructed baseline for the Budget application's Bank Account creation screen ([`app.screen.accounts.record`](../../../inventory/application/screens/accounts/record/accounts-record.screen.md#accounts-record)) in all four documented states across the desktop, tablet, and mobile viewports: Default, Validation Error, Submitting, and Creation Failure. It reproduces the application shell with Bank Accounts as the active navigation item, the "Dashboard / Bank Accounts" breadcrumb, the "Bank Accounts" page title and the "New bank account" page heading, and the single-column form with the Account number, Name, Description, Currency (Polski złoty) and Opened at fields above the Save button. The Validation Error frames add the inline error messages and red field states, the Submitting frames show the filled form with the Save button in its loading state, and the Creation Failure frames show the filled form with an enabled Save button and the "Could not create bank account" snackbar. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `6ea30e08-0bfe-806f-8009-2ad87edec691` | `app.screen.accounts.record-desktop` | Desktop viewport, Default: shell with active Bank Accounts and the "New bank account" heading, empty Account number, Name and Description fields, Currency select showing Polski złoty, empty Opened at date field, and the disabled Save button below. |
| `6ea30e08-0bfe-806f-8009-2ad8813fb0d2` | `app.screen.accounts.record-tablet` | Tablet viewport, Default: icon-rail shell and the same single-column form with disabled Save button. |
| `6ea30e08-0bfe-806f-8009-2ad883050f15` | `app.screen.accounts.record-mobile` | Mobile viewport, Default: app-bar-only shell and the same single-column form at the narrower width with disabled Save button. |
| `6ea30e08-0bfe-806f-8009-2ad890051572` | `app.screen.accounts.record.validation-error-desktop` | Desktop viewport, Validation Error: "INVA LID" account number with the format error, "ab" name with the minimum length error, "x" description with the minimum length error, Polski złoty currency, "15.01.2030" opened-at with "Has to be a date in past", and the disabled Save button. |
| `6ea30e08-0bfe-806f-8009-2ad8930522e8` | `app.screen.accounts.record.validation-error-tablet` | Tablet viewport, Validation Error: icon-rail shell and the same red field states with inline error messages. |
| `6ea30e08-0bfe-806f-8009-2ad8959c91d3` | `app.screen.accounts.record.validation-error-mobile` | Mobile viewport, Validation Error: app-bar-only shell and the same red field states, with the account number format error wrapped onto two lines. |
| `6ea30e08-0bfe-806f-8009-2ad8a09a9a3d` | `app.screen.accounts.record.submitting-desktop` | Desktop viewport, Submitting: filled form (PL12 1234 1234 1234 1234 1234, Test Account, Test description, Polski złoty, 15.01.2025) with the Save button showing its loading indicator. |
| `6ea30e08-0bfe-806f-8009-2ad8a37d0de4` | `app.screen.accounts.record.submitting-tablet` | Tablet viewport, Submitting: icon-rail shell and the filled form with the loading Save button. |
| `6ea30e08-0bfe-806f-8009-2ad8a5f19af6` | `app.screen.accounts.record.submitting-mobile` | Mobile viewport, Submitting: app-bar-only shell and the filled form with the loading Save button. |
| `6ea30e08-0bfe-806f-8009-2ad8af8795bb` | `app.screen.accounts.record.creation-failure-desktop` | Desktop viewport, Creation Failure: filled form with an enabled Save button and the error snackbar "Could not create bank account" with its icon and close action at the bottom left. |
| `6ea30e08-0bfe-806f-8009-2ad8b2554b3a` | `app.screen.accounts.record.creation-failure-tablet` | Tablet viewport, Creation Failure: filled form with the enabled Save button and the error snackbar at the bottom left. |
| `6ea30e08-0bfe-806f-8009-2ad8b5718283` | `app.screen.accounts.record.creation-failure-mobile` | Mobile viewport, Creation Failure: filled form with the enabled Save button and the error snackbar at the bottom of the mobile screen. |
