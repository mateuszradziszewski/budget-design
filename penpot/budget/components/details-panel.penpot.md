# Details Panel

- ID: `penpot.budget.details-panel`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Components/Details Panel
- Page ID: `cadf1b11-0513-80dd-8009-2a9508eca9ba`

## Overview

The Details Panel page contains the reconstructed baseline for the Budget application's Details Panel component ([`app.component.details-panel`](../../../inventory/application/components/details-panel.component.md#details-panel)). It reproduces the panel in its default empty state as observed on the Expense Taxonomy list screen: the "Details" title and the message "Select a group or category to edit." (wrapped across multiple lines in the mobile frame as evidenced). The panel is positioned as it appears in the application at each viewport. The group and category editors, the new group and new category forms, and the unsaved changes dialog are not reproduced because the page carries one viewport-variant frame per viewport.

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `cadf1b11-0513-80dd-8009-2a95095fe4dc` | `app.component.details-panel-desktop` | Desktop viewport with the details panel showing the Details title and the "Select a group or category to edit." message. |
| `cadf1b11-0513-80dd-8009-2a950965923e` | `app.component.details-panel-tablet` | Tablet viewport with the details panel showing the Details title and the empty-state message. |
| `cadf1b11-0513-80dd-8009-2a95096b17a8` | `app.component.details-panel-mobile` | Mobile viewport with the details panel showing the Details title and the empty-state message wrapped across four lines as evidenced. |
