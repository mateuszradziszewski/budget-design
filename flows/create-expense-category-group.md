# Flow: Create expense category group

**Entry route:** `/expense-taxonomy`  
**Screens:** expense-taxonomy → CreateGroupDialog  
**State:** DRAFT

## Steps

1. User is on Expense Taxonomy screen; hierarchy shows existing groups.
2. User clicks "Create group" (Button, contained, primary).
3. Create group dialog opens (focus trapped, title "New Group").
4. User fills Name (required) and Description.
5. User clicks Save → group appears in hierarchy; details panel shows new group.
6. User clicks Cancel → dialog closes, no change.

## Interaction states

- Empty name → Save disabled, error text under field.
- Saving → Save disabled + spinner.
- Success → toast, hierarchy updated.

## Responsive behaviour

- Desktop/tablet: centred dialog, ~400px wide.
- Mobile: full-screen dialog.
