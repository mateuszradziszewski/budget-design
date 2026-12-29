# Snackbar Feedback

- ID: `penpot.budget.snackbar-feedback`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Components/Snackbar Feedback
- Page ID: `cadf1b11-0513-80dd-8009-2a967e0664b9`

## Overview

The Snackbar Feedback page contains the reconstructed baseline for the Budget application's Snackbar Feedback component ([`app.component.snackbar-feedback`](../../../inventory/application/components/snackbar-feedback.component.md#snackbar-feedback)). It reproduces the error-severity feedback alert observed in the operation-failure state of the bank account settings screen: the snackbar host with one error alert reading "Could not correct bank account name and description", an error icon, and a close action, anchored at the bottom-left of the viewport; on the mobile frame the message wraps to two lines as evidenced. The info-severity success message variant is not reproduced because the page carries one viewport-variant frame per viewport.

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `cadf1b11-0513-80dd-8009-2a967e284079` | `app.component.snackbar-feedback-desktop` | Desktop viewport with the bottom-left error alert, error icon, message, and close action. |
| `cadf1b11-0513-80dd-8009-2a967e2be4af` | `app.component.snackbar-feedback-tablet` | Tablet viewport with the bottom-left error alert, error icon, message, and close action. |
| `cadf1b11-0513-80dd-8009-2a967e2e8f19` | `app.component.snackbar-feedback-mobile` | Mobile viewport with the full-width bottom error alert, error icon, two-line message, and close action as evidenced. |
