# Flow: Create expense category

**Entry route:** `/expense-taxonomy`  
**Screens:** expense-taxonomy → CreateCategoryDialog  
**State:** DRAFT

## Steps

1. User selects a group in the hierarchy.
2. User clicks "Create category" (Button, contained, primary).
3. Create category dialog opens; fields: Name, Description, Compulsory cost of living
   (checkbox), Applicability timeline.
4. User fills fields and clicks Save → category appears under the group in hierarchy.
5. User clicks Cancel → dialog closes.

## Interaction states

- No group selected → "Create category" disabled.
- Invalid timeline → error text, Save disabled.

## Responsive behaviour

- Dialog sizing as per create-group flow.
