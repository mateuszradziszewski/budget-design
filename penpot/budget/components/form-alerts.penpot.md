# Form Alerts

- ID: `penpot.budget.form-alerts`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Components/Form Alerts
- Page ID: `cadf1b11-0513-80dd-8009-2a967f12f904`

## Overview

The Form Alerts page contains the reconstructed baseline for the Budget application's Form Alerts component ([`app.component.form-alerts`](../../../inventory/application/components/form-alerts.component.md#form-alerts)). It reproduces the single error-severity alert observed in the category validation-error state of the Expense Taxonomy screen: the inline alert reading "Name is required" with an error icon, positioned above the form field where it appears in the details panel. The mobile frame reproduces the evidenced narrow rendering in which the alert message is clipped at the alert's right edge. Stacked multi-alert stacks and the other forms that use the component are not reproduced because the page carries one viewport-variant frame per viewport.

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `cadf1b11-0513-80dd-8009-2a967f53d81c` | `app.component.form-alerts-desktop` | Desktop viewport with the full-width error alert "Name is required", error icon, and message above the field position. |
| `cadf1b11-0513-80dd-8009-2a967f587297` | `app.component.form-alerts-tablet` | Tablet viewport with the error alert "Name is required", error icon, and message at the narrower details-panel width. |
| `cadf1b11-0513-80dd-8009-2a967f62ddc3` | `app.component.form-alerts-mobile` | Mobile viewport with the narrow error alert and clipped, wrapped message as evidenced. |
