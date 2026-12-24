# Text Field

- ID: `mui.textField`
- Type: MUI
- Purpose: Standard MUI text input used in forms and filter selectors.
- Implementation: `@mui/material/TextField`
- Design System Reference: MUI standard `TextField` (no application-specific theme override observed)

## Application Usage

Observed variants:

| Variant | Prop combination | Usage |
|---|---|---|
| Standard | `variant="standard"` with `fullWidth` | Account and wallet form fields (via `TextInput`/`IBANInput`), taxonomy group/category editor fields, and taxonomy creation forms |
| Default | default variant with `fullWidth` and `size="small"` | Search/input fields in filter selectors |

The taxonomy forms also use `TextField` with the `select` prop for the disabled Group selector. Invalid fields display error state and helper text through `TextInput` (`error`, `helperText`).
