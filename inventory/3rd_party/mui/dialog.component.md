# Dialog

- ID: `mui.dialog`
- Type: MUI
- Purpose: Modal dialog for confirmation prompts.
- Implementation: `@mui/material/Dialog`
- Design System Reference: MUI standard `Dialog` (no application-specific theme override observed)

## Application Usage

Used through the shared `ConfirmationDialog` component (`Dialog`, `DialogTitle`, `DialogContent`, `DialogContentText`, `DialogActions`) for:

- Bank account confirmation prompts: confirm bank account closure, confirm bank account reopening
- Settings changes: confirm currency change (account and wallet), confirm usage timeline change (wallet), and remove wallet
- Expense taxonomy unsaved-changes prompt when changing selection from a dirty editor

No create/edit forms are rendered in dialogs; taxonomy editing and creation are inline in the details panel.

The confirm action uses `variant="contained" color="error"`; the cancel action is a default button. Closing the dialog invokes the cancel callback.
