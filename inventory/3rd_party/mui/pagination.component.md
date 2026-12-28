# Pagination

- ID: `mui.component.pagination`
- Source: MUI
- Purpose: Numbered page navigation for multi-page lists.

## Penpot Reference

Penpot reference file: [penpot.mui.pagination](../../../penpot/budget-material-ui-components/pagination.penpot.md#pagination)

## Structure

| Element | Description |
|---|---|
| Page controls | Numbered page buttons with previous/next navigation and a highlighted current page. |
| Count | Total number of pages derived from the matching item count and selected page size. |

## Behavior

- Displayed in the accounts and wallets list footers only when there is more than one page.
- Selecting a page loads that page and updates the highlighted current page.
- Hidden while there are zero or one pages, while remaining available to any list that uses the shared pagination footer.
- Application usage is described in [`app.component.list-pagination`](../../application/components/list-pagination.component.md#list-pagination).
