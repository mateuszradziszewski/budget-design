# Text Field

- ID: `mui.component.text-field`
- Source: MUI
- Purpose: Standard MUI text input used in forms and filter selectors.

## Penpot Reference

Penpot reference file: [penpot.mui.text-field](../../../penpot/budget-material-ui-components/text-field.penpot.md#text-field)

## Structure

| Type | Description |
|---|---|
| Standard field | Full-width form field used for account, wallet, and taxonomy inputs |
| Compact filter field | Small full-width input used as a search field in filter selectors |
| Select-style field | Field presenting a disabled group selection in taxonomy forms |

## Behavior

- Invalid fields show an error state and explanatory helper text below the input.
- Account and wallet fields are arranged as single-column form rows.
- Compact filter fields appear in the filter builder; see [`app.component.filter-selector`](../../application/components/filter-selector.component.md#filter-selector).
- Form-level validation messages are shown above fields by [`app.component.form-alerts`](../../application/components/form-alerts.component.md#form-alerts).
