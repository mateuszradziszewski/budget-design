# Button

- ID: `mui.component.button`
- Source: MUI
- Purpose: Standard MUI button used by the application.

## Penpot Reference

Penpot reference file: [penpot.mui.button](../../../penpot/budget-material-ui-components/button.penpot.md#button)

## Structure

Observed button presentations:

| Type | Description |
|---|---|
| Filled primary | Form submit and save actions, Change currency, Change timeline, Close account, Reopen account, Create (taxonomy forms) |
| Filled destructive | Confirmation dialog confirm action and Remove Wallet |
| Outlined | Cancel actions in taxonomy creation forms and Edit Timeline |
| Outlined destructive | Delete Group and Delete Category |
| Text | Inline add actions such as Add new, Add Group, Add Category, and Add Interval |

## Behavior

- Submit actions show a loading indicator while the action is in progress.
- Form submit actions are disabled while the form is unchanged or contains validation errors.
- Destructive actions use an error-coloured appearance, and confirmation dialogs pair an error-coloured confirm action with a default cancel action.
