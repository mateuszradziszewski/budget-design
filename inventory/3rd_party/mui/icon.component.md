# Icon

- ID: `mui.component.icon`
- Source: MUI
- Purpose: Standard MUI icons used for navigation entries, entity identification, and actions across the application.

## Structure

| Element | Description |
|---|---|
| Navigation icon | Section and entity icon shown beside navigation sidebar entries (Dashboard, Bank Accounts, Wallets, Expense Taxonomy). |
| Entity icon | Bank account or wallet icon shown in list row avatars. |
| Action icon | Add, Save, Delete, Close, Search, and Clear icons placed inside buttons, chips, and filter controls. |
| Control icon | Expand/collapse chevrons, drag handle, star marker, and interval marker shown in hierarchy and timeline editors. |

## Variants

| Variant | Description |
|---|---|
| Navigation Icon | Section or entity icon shown beside a navigation sidebar entry. |
| Entity Icon | Bank account or wallet icon shown in a list row avatar. |
| Action Icon | Add, save, delete, close, search, or clear icon shown inside a button, chip, or filter control. |
| Control Icon | Expand/collapse chevron, drag handle, star marker, or interval marker shown in hierarchy and timeline editors. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | The icon is displayed. | Renders the standard icon glyph in its context. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Navigation Icon | Default | — | — | — |
| Entity Icon | Default | — | — | — |
| Action Icon | Default | — | — | — |
| Control Icon | Default | — | — | — |

## Behavior

- Icons accompany labels or actions rather than appearing as standalone illustrations.
- Navigation icons identify the Dashboard, Bank Accounts, Wallets, and Expense Taxonomy sidebar entries.
- Account rows show a bank account icon and wallet rows show a wallet icon in their avatar; loading rows replace the icon with a spinner.
- Hierarchy rows use expand/collapse chevrons and a drag handle for reordering, and taxonomy groups show a star marker.
- Transaction interval rows use a colored interval marker and a delete icon button.
- Related components: [`mui.component.avatar`](./avatar.component.md#avatar), [`mui.component.button`](./button.component.md#button).
