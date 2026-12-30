# Avatar

- ID: `mui.component.avatar`
- Source: MUI
- Purpose: Leading icon container for account and wallet list rows.

## Structure

| Element | Description |
|---|---|
| List row avatar | Circular avatar placed at the start of an account or wallet list row, next to the row text. |

## Variants

| Variant | Description |
|---|---|
| Account Avatar | Circular avatar displaying an account icon at the start of a bank account list row. |
| Wallet Avatar | Circular avatar displaying a wallet icon at the start of a wallet list row. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | The row is not loading. | Displays the account or wallet icon. |
| Loading | The row is loading. | Replaces the icon with a small circular progress indicator; the row cannot be opened. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Account Avatar | Default | — | — | — |
| Account Avatar | Loading | — | — | — |
| Wallet Avatar | Default | — | — | — |
| Wallet Avatar | Loading | — | — | — |

## Behavior

- Displays an account icon for bank account rows and a wallet icon for wallet rows.
- While a row is loading, the icon is replaced by a small circular progress indicator and the row cannot be opened.
- Related components: [`mui.component.progress`](./progress.component.md#progress).
