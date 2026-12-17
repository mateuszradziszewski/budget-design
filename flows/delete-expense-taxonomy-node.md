# Flow: Delete expense taxonomy node

**Entry route:** `/expense-taxonomy`  
**Screens:** expense-taxonomy → AlertDialog  
**State:** DRAFT

## Steps

1. User selects a node; clicks Delete (Button, outlined, error).
2. Confirmation dialog opens: title "Delete <node>", body text, Cancel / Delete buttons.
3. User clicks Delete → node removed from hierarchy; details panel resets to empty.
4. User clicks Cancel → dialog closes, node unchanged.

## Interaction states

- Delete button primary action, `color.error.main`.
- Confirmation required for destructive action.

## Responsive behaviour

- Dialog sizing as per other dialogs.
