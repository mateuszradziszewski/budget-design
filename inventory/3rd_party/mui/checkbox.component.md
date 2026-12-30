# Checkbox

- ID: `mui.component.checkbox`
- Source: MUI
- Purpose: Boolean checkbox for the "Essential Cost of Living" flag on expense categories.

## Structure

| Element | Description |
|---|---|
| Essential Cost of Living checkbox | Checkbox with the label "Essential Cost of Living", used in the new-category form and the category editor. |

## Variants

| Variant | Description |
|---|---|
| Default | "Essential Cost of Living" checkbox used in the new-category form and the category editor. |

## States

| State | Reached When | Description |
|---|---|---|
| Unchecked | The category is not marked as essential. | Checkbox is unchecked; it starts unchecked in the new-category form. |
| Checked | The category is marked as essential. | Checkbox is checked; essential categories show a star indicator in the hierarchy. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Unchecked | — | — | — |
| Default | Checked | — | — | — |

## Behavior

- Checked means the category is marked as essential; unchecked means it is not.
- Starts unchecked in the new-category form and reflects the category's current value in the category editor.
- Toggling the checkbox marks the form as changed; the category editor's Save button then becomes available when all other validation passes. The Create button in the new-category form is always available and submits the checked state.
- Saving or creating the category submits the current checked state; essential categories show a star indicator in the hierarchy.

## Implementation

The application renders a native checkbox input wrapped by MUI `FormControlLabel`; the MUI `Checkbox` component itself is not used. The Penpot reference is the Material UI library page for Checkbox.
