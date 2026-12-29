# Wallet Record

- ID: `penpot.budget.wallet-record`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Screens/Wallet Record
- Page ID: `9447d75e-94b3-8061-8009-2b88afc9a8a3`

## Overview

The Wallet Record page contains the reconstructed baseline for the Budget application's new-wallet creation screen ([`app.screen.wallets.record`](../../../inventory/application/screens/wallets/record/wallets-record.screen.md#wallets-record)) in all five documented states across the desktop, tablet, and mobile viewports: Default, Validation Error, Submitting, Unavailable Currency, and Creation Failure. It reproduces the application shell with Wallets as the active navigation item, the "Dashboard / Wallets" breadcrumb, the "Wallets" page title and the "New wallet" page heading, the "General information" card with its Name and Currency fields, the "Usage timeline" card with the interval timeline view (full-width interval bar with shaded infinite edges), the interval editor with Start/End Date fields, delete control and Add Interval button, and the disabled Save button below the cards. The Validation Error frames add the error alert above the cards, the inline Name error and the shifted cards; the Submitting frames show the filled Name, Currency and interval values with the loading Save button; the Unavailable Currency frames show the open currency option list with the taken currencies disabled; the Creation Failure frames show the filled form with the "Could not create wallet" error snackbar. State frames are grouped vertically by state in inventory order (desktop, tablet, mobile top to bottom).

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `9447d75e-94b3-8061-8009-2b8f73f7994a` | `app.screen.wallets.record-desktop` | Desktop viewport, Default: shell with Wallets active, "Dashboard / Wallets" breadcrumb, "Wallets" title and "New wallet" heading; General information card with empty Name and Currency fields; Usage timeline card with the red interval bar "Usage interval 1" spanning the full track with shaded infinite edges, the 01-12-2026 / 31-12-2026 date axis, the interval editor with placeholder date fields, delete control and Add Interval button; disabled Save button at the viewport bottom. |
| `9447d75e-94b3-8061-8009-2b8f790d841c` | `app.screen.wallets.record-tablet` | Tablet viewport, Default: icon-rail shell with the same stacked cards at the narrower width. |
| `9447d75e-94b3-8061-8009-2b8f7df159a5` | `app.screen.wallets.record-mobile` | Mobile viewport, Default: app-bar-only shell, General information card, and the Usage timeline card with the interval editor and Add Interval button clipped at the viewport bottom. |
| `9447d75e-94b3-8061-8009-2b9060c05dc6` | `app.screen.wallets.record.validation-error-desktop` | Desktop viewport, Validation Error: the error alert "Has to be at least 3 characters long" above the cards, the taller General information card with the red Name label, value "ab", red underline and helper text, the Currency field shifted within the card, and the Usage timeline and Save content shifted down. |
| `9447d75e-94b3-8061-8009-2b90658172fc` | `app.screen.wallets.record.validation-error-tablet` | Tablet viewport, Validation Error: icon-rail shell with the error alert, inline Name error and shifted cards. |
| `9447d75e-94b3-8061-8009-2b906a1e8484` | `app.screen.wallets.record.validation-error-mobile` | Mobile viewport, Validation Error: app-bar-only shell with the error alert above the cards and the inline Name error. |
| `9447d75e-94b3-8061-8009-2b906e40d207` | `app.screen.wallets.record.submitting-desktop` | Desktop viewport, Submitting: filled General information fields ("Test Wallet", "Polski złoty"), the interval timeline with hatched infinite edges, 01-01-2025 / 01-06-2025 axis and 01.01.2025 / 01.06.2025 interval values, delete control and Add Interval button, and the disabled Save button showing a loading spinner. |
| `9447d75e-94b3-8061-8009-2b90730d3b88` | `app.screen.wallets.record.submitting-tablet` | Tablet viewport, Submitting: icon-rail shell with the filled form, dated timeline and loading Save button. |
| `9447d75e-94b3-8061-8009-2b9077bb04de` | `app.screen.wallets.record.submitting-mobile` | Mobile viewport, Submitting: scrolled content with the filled General information and Usage timeline cards and the loading Save button at the bottom. |
| `9447d75e-94b3-8061-8009-2b90b416b64a` | `app.screen.wallets.record.unavailable-currency-desktop` | Desktop viewport, Unavailable Currency: default form with the Currency select focused (blue label and underline) and its option list open below, showing "Polski złoty" highlighted and the disabled options "Dolar amerykański (already taken)" and "Euro (already taken)". |
| `9447d75e-94b3-8061-8009-2b90b9302466` | `app.screen.wallets.record.unavailable-currency-tablet` | Tablet viewport, Unavailable Currency: icon-rail shell with the open currency option list over the lower content. |
| `9447d75e-94b3-8061-8009-2b90be206b45` | `app.screen.wallets.record.unavailable-currency-mobile` | Mobile viewport, Unavailable Currency: app-bar-only shell with the open currency option list at the narrower width. |
| `9447d75e-94b3-8061-8009-2b90c38c57c6` | `app.screen.wallets.record.creation-failure-desktop` | Desktop viewport, Creation Failure: the filled form with dated timeline as in Submitting (with the normal disabled Save icon) and the error snackbar "Could not create wallet" with error icon and close action at the bottom left. |
| `9447d75e-94b3-8061-8009-2b90c87789cc` | `app.screen.wallets.record.creation-failure-tablet` | Tablet viewport, Creation Failure: filled form with dated timeline and the error snackbar at the bottom left. |
| `9447d75e-94b3-8061-8009-2b90cd32b21c` | `app.screen.wallets.record.creation-failure-mobile` | Mobile viewport, Creation Failure: scrolled filled form with the single-line error snackbar "Could not create wallet" at the bottom. |
