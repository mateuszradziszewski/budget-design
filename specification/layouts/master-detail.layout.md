# Master-Detail Layout

- ID: `layout.masterDetail`
- Status: Example template; replace with approved Penpot measurements.

## Penpot Reference

- File:
- Page:
- Frame:
- Frame ID:

## Structure

Two side-by-side panels:
- **Master (left)**: hierarchical list or tree with action buttons in the header.
- **Detail (right)**: read-only or editable details of the selected item, or an empty state.

Used by: Expense Taxonomy list.

## Dimensions

| Region | Property | Value |
|---|---|---:|
| Master panel (desktop) | Width | Not captured |
| Detail panel (desktop) | Width | Not captured |
| Master panel (tablet) | Width | Not captured |
| Detail panel (tablet) | Width | Not captured |
| Master panel (mobile) | Width | Not captured |
| Detail panel (mobile) | Width | Not captured |
| Gap between panels | Width | Not captured |

## Responsive Behavior

- Desktop (1440×900): both panels side by side, approximately equal width.
- Tablet (834×1112): both panels side by side, narrower.
- Mobile (390×844): both panels remain side by side, compressed.

## Components

- [`app.component.hierarchyPanel`](../../inventory/components/application/hierarchy-panel.component.md#app-hierarchypanel)
- [`app.component.detailsPanel`](../../inventory/components/application/details-panel.component.md#app-detailspanel)
- [`mui.component.paper`](../../inventory/components/mui/paper.component.md#paper)
