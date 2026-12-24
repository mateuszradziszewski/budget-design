# Button

- ID: `mui.button`
- Type: MUI
- Purpose: Standard MUI button used by the application.
- Implementation: `@mui/material/Button`
- Design System Reference: MUI standard `Button` (no application-specific theme override observed)

## Application Usage

Observed variants and usage:

| Variant | Prop combination | Usage |
|---|---|---|
| Contained primary | `variant="contained"` | Form submit/save buttons (`FormSubmitButton`), Change currency, Change timeline, Close account, Reopen account, Create (taxonomy forms) |
| Contained error | `variant="contained" color="error"` | Confirmation dialog confirm button, Remove Wallet |
| Outlined | `variant="outlined"` | Cancel actions in taxonomy creation forms, Edit Timeline |
| Outlined error | `variant="outlined" color="error" size="small"` | Delete Group, Delete Category |
| Text | default variant, `size="small"` | Add new (lists), Add Group, Add Category, Add Interval |

`FormSubmitButton` (shared wrapper) sets `type="submit"`, `variant="contained"`, a Save icon, `loading={isSubmitting}`, and `disabled` when validation errors exist or the form is not dirty.
