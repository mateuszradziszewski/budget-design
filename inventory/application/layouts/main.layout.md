# Main Layout

- ID: `app.layout.main`
- Purpose: Application shell providing responsive sidebar navigation, a top app bar, and a shared content outlet used by all feature screens.
- Composed components: [`toolpad.component.dashboard-layout`](../../design_system/3rd_party/toolpad/dashboard-layout.component.md#dashboard-layout)

## Structure

- **App bar**: top bar with navigation toggle, application branding, and theme mode toggle.
  - [`app.component.app-bar`](../../design_system/custom/app-bar.component.md#app-bar)
- **Sidebar**: navigation drawer — expanded on desktop, collapsed icon rail on tablet, and hidden or overlay navigation on mobile.
  - [`app.component.sidebar`](../../design_system/custom/sidebar.component.md#sidebar)
- **Content outlet**: renders the active feature screen inside a content container that shows the section breadcrumb and page heading.
  - [`toolpad.component.page-container`](../../design_system/3rd_party/toolpad/page-container.component.md#page-container)

## Navigation

Navigation is organised into two sections:

| Section | Item | Icon |
|---|---|---|
| Main items | Dashboard | Dashboard |
| Settings | Bank Accounts | Shopping cart |
| Settings | Wallets | Wallet |
| Settings | Expense Taxonomy | Category |
