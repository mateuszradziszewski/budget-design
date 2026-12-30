# Text Field

- ID: `mui.component.text-field`
- Source: MUI
- Purpose: Standard MUI text input used in forms and filter selectors.

## Structure

| Type | Description |
|---|---|
| Standard field | Full-width form field used for account, wallet, and taxonomy inputs |
| Compact filter field | Small full-width input used as a search field in filter selectors |
| Select-style field | Field presenting a disabled group selection in taxonomy forms |

## Variants

| Variant | Description |
|---|---|
| Standard Field | Full-width form field used for account, wallet, and taxonomy inputs. |
| Compact Filter Field | Small full-width input used as a search field in filter selectors. |
| Select-style Field | Field presenting a disabled group selection in taxonomy forms. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | The field has no validation error. | Shows the field and any helper text. |
| Error | The field value is invalid. | Shows an error state and explanatory helper text below the input. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Standard Field | Default | — | — | — |
| Standard Field | Error | — | — | — |
| Compact Filter Field | Default | — | — | — |
| Compact Filter Field | Error | — | — | — |
| Select-style Field | Default | — | — | — |
| Select-style Field | Error | — | — | — |

## Behavior

- Invalid fields show an error state and explanatory helper text below the input.
- Account and wallet fields are arranged as single-column form rows.
- Compact filter fields appear in the filter builder; see [`app.component.filter-selector`](../../application/components/filter-selector.component.md#filter-selector).
- Form-level validation messages are shown above fields by [`app.component.form-alerts`](../../application/components/form-alerts.component.md#form-alerts).
