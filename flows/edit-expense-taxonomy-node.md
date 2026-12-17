# Flow: Edit expense taxonomy node

**Entry route:** `/expense-taxonomy`  
**Screens:** expense-taxonomy → GroupEditorDialog / CategoryEditorDialog  
**State:** DRAFT

## Steps

1. User selects a node; details panel shows editable fields.
2. User clicks Edit → editor dialog opens pre-filled with current values.
3. User edits and clicks Save → node updated in hierarchy and details panel.
4. User clicks Cancel → changes discarded.

## Interaction states

- Delete action → confirmation dialog, destructive color.
- Compulsory cost of living toggle → checked/unchecked visual.

## Responsive behaviour

- Dialog sizing as per create flows.
