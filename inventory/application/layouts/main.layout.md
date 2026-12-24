# Main Layout

- ID: `layout.main`
- Purpose: Application shell built on Toolpad `DashboardLayout` and `PageContainer` — responsive sidebar navigation, top app bar, and a content outlet shared by all feature screens.

## Structure

- **App bar**: top bar with navigation toggle, application branding, and theme mode toggle.
  - [`app.appBar`](../components/application/app-bar.component.md#app-bar)
- **Sidebar**: navigation drawer — expanded on desktop, collapsed icon rail on tablet, and hidden/overlay navigation on mobile.
  - [`app.sidebar`](../components/application/sidebar.component.md#sidebar)
- **Content outlet**: renders the active feature screen inside the Toolpad `PageContainer`, which shows the section breadcrumb and page container heading.

## Navigation

Two sections configured in `navigation.ts`:

| Section | Item | Icon |
|---|---|---|
| Main items | Dashboard | Dashboard |
| Settings | Bank Accounts | Shopping cart |
| Settings | Wallets | Wallet |
| Settings | Expense Taxonomy | Category |
