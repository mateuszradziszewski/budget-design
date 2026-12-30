# Stack

- ID: `mui.component.stack`
- Source: MUI
- Purpose: Vertical layout container that arranges sibling content with consistent spacing.

## Structure

| Element | Description |
|---|---|
| Vertical layout container | Single-column container that stacks its children from top to bottom with spacing between them. |

## Variants

| Variant | Description |
|---|---|
| List Layout Stack | Arranges the list action buttons, filters, list content, and pagination in account and wallet list screens. |
| Form Alert Stack | Arranges stacked validation alerts above form fields. |
| Record Form Stack | Arranges the alert area and content cards in the wallet record form. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | The container is displayed. | Shows its children stacked vertically in order with spacing between them. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| List Layout Stack | Default | — | — | — |
| Form Alert Stack | Default | — | — | — |
| Record Form Stack | Default | — | — | — |

## Behavior

- Stacks children vertically in a single column with consistent spacing; no horizontal stack was observed.
- The list layout stack orders actions, filters, list content, and pagination from top to bottom.
- The form alert stack groups multiple validation alerts in order above the form fields.
- The record form stack places the alert area above the form sections.
- Related application components: [`app.component.form-alerts`](../../application/components/form-alerts.component.md#form-alerts), [`app.component.list-pagination`](../../application/components/list-pagination.component.md#list-pagination).
