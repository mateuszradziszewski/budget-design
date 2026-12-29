# Hierarchy Panel

- ID: `penpot.budget.hierarchy-panel`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Components/Hierarchy Panel
- Page ID: `cadf1b11-0513-80dd-8009-2a95053921e5`

## Overview

The Hierarchy Panel page contains the reconstructed baseline for the Budget application's Hierarchy Panel component ([`app.component.hierarchy-panel`](../../../inventory/application/components/hierarchy-panel.component.md#hierarchy-panel)). It reproduces the implemented panel in its default loaded state as observed on the Expense Taxonomy list screen: the "Hierarchy" header with the "Add Group" button, and the tree of five top-level groups (Housing, Food & Dining, Transport, Health & Fitness, Entertainment) shown collapsed, each with its drag handle, expand control, and "Add Category" button. No node is selected. The desktop and tablet frames reproduce the panel at its content-column position; the mobile frame reproduces the evidenced narrow two-column layout including wrapped group names and wrapped "Add Category" button labels. Loading, empty, expanded, selected, and reordered states are not reproduced because the page carries one viewport-variant frame per viewport.

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `cadf1b11-0513-80dd-8009-2a9505772e6f` | `app.component.hierarchy-panel-desktop` | Desktop viewport with the hierarchy panel: header and Add Group button, collapsed groups with drag handles, expand chevrons, and Add Category buttons. |
| `cadf1b11-0513-80dd-8009-2a9505802042` | `app.component.hierarchy-panel-tablet` | Tablet viewport with the same hierarchy content and groups at the narrower content column. |
| `cadf1b11-0513-80dd-8009-2a950585f819` | `app.component.hierarchy-panel-mobile` | Mobile viewport with the panel in its narrow layout as evidenced: wrapped group names and wrapped Add Category button labels. |
