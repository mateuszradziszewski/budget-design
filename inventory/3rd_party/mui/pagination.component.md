# Pagination

- ID: `mui.component.pagination`
- Source: MUI
- Purpose: Numbered page navigation for multi-page lists.

## Structure

| Element | Description |
|---|---|
| Page controls | Numbered page buttons with previous/next navigation and a highlighted current page. |
| Count | Total number of pages derived from the matching item count and selected page size. |

## Variants

| Variant | Description |
|---|---|
| Numbered Pagination | Numbered page buttons with previous/next navigation and a highlighted current page. |

## States

| State | Reached When | Description |
|---|---|---|
| Visible | The list has more than one page. | Shows the page controls and highlighted current page. |
| Hidden | The list has zero or one page. | Page controls are not shown. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Numbered Pagination | Visible | — | — | — |
| Numbered Pagination | Hidden | — | — | — |

## Behavior

- Displayed in the accounts and wallets list footers only when there is more than one page.
- Selecting a page loads that page and updates the highlighted current page.
- Hidden while there are zero or one pages, while remaining available to any list that uses the shared pagination footer.
- Application usage is described in [`app.component.list-pagination`](../../application/components/list-pagination.component.md#list-pagination).
