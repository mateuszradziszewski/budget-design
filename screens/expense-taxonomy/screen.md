# Screen: Expense Taxonomy

**Route:** `/expense-taxonomy`  
**Viewports:** desktop, tablet, mobile  
**State:** IN_REVIEW  
**Penpot page:** `expense-taxonomy`  
**Penpot frames:** `expense-taxonomy-desktop`, `expense-taxonomy-tablet`, `expense-taxonomy-mobile`  
**E2E tests:** `tests/expense-taxonomy/hierarchy-display.spec.ts`, `tests/smoke/expense-taxonomy-page.spec.ts`

## Purpose

Display a hierarchical list of expense category groups and categories. The user can browse
the tree, select a node to view/edit its details, and (where permitted) create, edit or
delete groups and categories through dedicated dialogs.

## Layout

- **Root:** `ApplicationShell` with persistent navigation drawer (desktop) or temporary
  drawer (mobile).
- **Screen area:** two panels side by side on desktop/tablet; stacked vertically on mobile.
  - Left panel: `HierarchyPanel` — tree of groups and categories.
  - Right panel: `DetailsPanel` — read-only details of the selected node.
- **Create/Edit dialogs:** `CreateGroupDialog`, `CreateCategoryDialog`, `GroupEditorDialog`,
  `CategoryEditorDialog` — centred modal, overlay dims background.
- **Delete confirmation:** `AlertDialog` — destructive action, red `Delete` button.

## Components used

| Panel / area | MUI component | Variant | Tokens |
|---|---|---|---|
| Page heading | Typography | h5 | typography.h5 |
| Hierarchy panel | Paper | card, elevation 2 | color.background.paper, radius.card |
| Tree node | ListItem | default | spacing.unit |
| Node name | Typography | body1 | typography.body1 |
| Essential indicator | Chip | small | typography.caption, color.warning.main |
| Details panel | Paper | card, elevation 2 | color.background.paper, radius.card |
| Details heading | Typography | h6 | typography.subtitle1 |
| Form fields | TextField | filled | color.background.paper, radius.card |
| Checkbox | Checkbox | default | color.primary.main |
| Save / Cancel buttons | Button | contained / outlined | color.primary.main, typography.button |
| Delete button | Button | outlined | color.error.main |
| Dialog | Dialog | default | color.background.paper, radius.card |

## Interaction states

- **Default:** node not selected; details panel shows empty state ("Select a group or category to edit.").
- **Hover:** list item background `color.action.hover`.
- **Focus:** visible focus ring (MUI default), `color.primary.main`.
- **Active / selected:** node highlighted, `color.primary.light` text.
- **Disabled:** create/edit controls disabled when no node selected; `color.action.disabled`, opacity 0.38.
- **Loading:** skeleton or circular progress while read model catches up.
- **Empty:** "No taxonomy groups" heading + helper text.
- **Error:** inline `Alert` with `severity="error"`, `color.error.main`.

## Responsive behaviour

- **Desktop (1440×900):** navigation drawer expanded (320px), both panels visible side by side
  (hierarchy ≈ 530px, details ≈ 530px), hierarchy panel grows to the viewport height.
- **Tablet (834×1112):** navigation drawer collapsed to icons (64px), both panels still side by
  side (hierarchy ≈ 355px, details ≈ 355px).
- **Mobile (390×844):** navigation drawer temporary (overlay), both panels remain side by side
  and are compressed to ≈ 172px each; the hierarchy panel header wraps the `+ ADD GROUP`
  button onto two lines and the tree node label wraps onto two lines.

> The current implementation keeps both panels side by side at every viewport. Stacking them
> vertically below 600px is the intended behaviour of the design system but is not implemented
> yet; the frames document the shipped behaviour.

## Accessibility notes

- Tree nodes use `role="treeitem"` with accessible names from node name.
- Details panel heading `aria-level` matches visual hierarchy.
- Dialogs trap focus and return focus to the trigger on close.
- All form fields have visible labels (`getByLabel`).

## Design-to-implementation mapping

| Design token | MUI theme path | Frontend usage |
|---|---|---|
| color.primary.main | theme.palette.primary.main | primary buttons, links |
| color.background.paper | theme.palette.background.paper | panel backgrounds |
| typography.h5 | theme.typography.h5 | page heading ("Expense Taxonomy") |
| radius.card | theme.shape.borderRadius | panels, dialogs |
