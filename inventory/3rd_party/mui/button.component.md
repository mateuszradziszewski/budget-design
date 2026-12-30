# Button

- ID: `mui.component.button`
- Source: MUI
- Purpose: Standard MUI button used by the application.

## Structure

Observed button presentations:

| Type | Description |
|---|---|
| Filled primary | Form submit and save actions, Change currency, Change timeline, Close account, Reopen account, Create (taxonomy forms) |
| Filled destructive | Confirmation dialog confirm action and Remove Wallet |
| Outlined | Cancel actions in taxonomy creation forms and Edit Timeline |
| Outlined destructive | Delete Group and Delete Category |
| Text | Inline add actions such as Add new, Add Group, Add Category, and Add Interval |

## Variants

| Variant | Description |
|---|---|
| Filled Primary | Form submit and save actions, Change currency, Change timeline, Close account, Reopen account, and Create in taxonomy forms. |
| Filled Destructive | Confirmation dialog confirm action and Remove Wallet. |
| Outlined | Cancel actions in taxonomy creation forms and Edit Timeline. |
| Outlined Destructive | Delete Group and Delete Category. |
| Text | Inline add actions such as Add new, Add Group, Add Category, and Add Interval. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | The action is available. | Standard presentation for the variant. |
| Disabled | A form submit action is unchanged or the form contains validation errors. | The button is disabled. |
| Loading | A submit action is in progress. | Shows a loading indicator while the action runs. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Filled Primary | Default | — | — | — |
| Filled Primary | Disabled | — | — | — |
| Filled Primary | Loading | — | — | — |
| Filled Destructive | Default | — | — | — |
| Filled Destructive | Disabled | — | — | — |
| Filled Destructive | Loading | — | — | — |
| Outlined | Default | — | — | — |
| Outlined | Disabled | — | — | — |
| Outlined | Loading | — | — | — |
| Outlined Destructive | Default | — | — | — |
| Outlined Destructive | Disabled | — | — | — |
| Outlined Destructive | Loading | — | — | — |
| Text | Default | — | — | — |
| Text | Disabled | — | — | — |
| Text | Loading | — | — | — |

## Behavior

- Submit actions show a loading indicator while the action is in progress.
- Form submit actions are disabled while the form is unchanged or contains validation errors.
- Destructive actions use an error-coloured appearance, and confirmation dialogs pair an error-coloured confirm action with a default cancel action.
