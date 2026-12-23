# Main Layout

- ID: `layout.main`
- Purpose: Authenticated application shell — responsive sidebar navigation, top app bar, and content outlet shared by all feature screens.

## Structure

- **App bar**: fixed top bar with application title and navigation toggle.
  - [`app.appBar`](../components/application/app-bar.component.md#app-appbar)
- **Sidebar**: navigation drawer — permanent on desktop, collapsible drawer on mobile.
  - [`app.sidebar`](../components/application/sidebar.component.md#app-sidebar)
- **Content outlet**: renders the active feature screen inside a page container.

## Navigation

Two sections:

| Section | Item | Icon |
|---|---|---|
| Main items | Dashboard | Dashboard |
| Settings | Bank Accounts | Shopping cart |
| Settings | Wallets | Wallet |
| Settings | Expense Taxonomy | Category |
