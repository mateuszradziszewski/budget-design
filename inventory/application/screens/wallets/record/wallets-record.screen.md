# Wallets Record

- ID: `app.screen.wallets.record`
- Purpose: Create a new wallet record — name, currency, and usage timeline.
- Layout: [`app.layout.main`](../../../layouts/main.layout.md#main-layout)
- States: Default, Validation Error, Submitting, Unavailable Currency, Creation Failure

## Penpot Reference

Penpot reference file: [penpot.budget.wallet-record](../../../../../penpot/budget/screens/wallet-record.penpot.md#wallet-record)

## States

| State | Reached When | Visible Content and Copy | Controls and Regions |
|---|---|---|---|
| **Default** | Opening the wallet creation screen. | The content area shows the heading "New wallet" and two stacked cards: "General information" with a Name field and a Currency select (no value selected initially), and "Usage timeline" with an interval timeline view (a coloured interval bar labelled "Usage interval 1" with −∞/+∞ and date-axis labels), an interval editor card ("Usage interval 1" label with a coloured dot, an "Add Interval" button), and "Start Date (Optional)" and "End Date (Optional)" date fields. A Save submit button with a save icon sits below the cards. While wallet currencies load, the Currency select is disabled and shows the disabled option "Loading currencies...". | Name field, Currency select, interval editor, date fields, "Add Interval" button, and Save submit button, disabled while the form is unchanged or invalid. |
| **Validation Error** | Entering invalid values in the form. | Field and form validation errors appear in the form. Name is required and 3–100 characters ("Has to be at least 3 characters long", "Has to be at most 100 characters long"); Currency is required; the usage timeline requires at least one interval ("At least one interval is required"), an end date cannot be before its start date ("End date must be after start date"), intervals cannot overlap ("Intervals cannot overlap"), and intervals must be in chronological order ("Intervals must be in chronological order"). | Save stays disabled while errors exist. |
| **Submitting** | While the save request is in progress. | The Save button shows a loading indicator and the form remains on screen. | Form fields remain visible; Save is in loading state. |
| **Unavailable Currency** | Opening the currency selector when other wallets have assigned currencies. | Options already associated with another wallet are disabled and labelled "(already taken)" after the currency display name; the wallet's current currency remains selectable in edit contexts. | Currency selector with disabled options. |
| **Creation Failure** | When saving fails. | An error snackbar shows "Could not create wallet"; the user remains on the "New wallet" screen with the entered values intact. On success, a snackbar shows "Wallet created" and the application returns to the wallets list. | Entered values stay in the form. |

## Components

- [`mui.component.typography`](../../../../3rd_party/mui/typography.component.md#typography)
- [`mui.component.paper`](../../../../3rd_party/mui/paper.component.md#paper)
- [`mui.component.text-field`](../../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.component.select`](../../../../3rd_party/mui/select.component.md#select)
- [`mui.component.button`](../../../../3rd_party/mui/button.component.md#button)

## Screenshots

Every documented state must be captured at all configured viewport types (desktop, tablet, mobile). Captured screenshots are linked below; states not yet captured are marked accordingly.

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| **Default** | [Wallets record - default desktop](./wallets-record.screenshot-desktop.png) | [Wallets record - default tablet](./wallets-record.screenshot-tablet.png) | [Wallets record - default mobile](./wallets-record.screenshot-mobile.png) |
| **Validation Error** | [Wallets record - validation error desktop](./wallets-record.validation-error.screenshot-desktop.png) | [Wallets record - validation error tablet](./wallets-record.validation-error.screenshot-tablet.png) | [Wallets record - validation error mobile](./wallets-record.validation-error.screenshot-mobile.png) |
| **Submitting** | [Wallets record - submitting desktop](./wallets-record.submitting.screenshot-desktop.png) | [Wallets record - submitting tablet](./wallets-record.submitting.screenshot-tablet.png) | [Wallets record - submitting mobile](./wallets-record.submitting.screenshot-mobile.png) |
| **Unavailable Currency** | [Wallets record - unavailable currency desktop](./wallets-record.unavailable-currency.screenshot-desktop.png) | [Wallets record - unavailable currency tablet](./wallets-record.unavailable-currency.screenshot-tablet.png) | [Wallets record - unavailable currency mobile](./wallets-record.unavailable-currency.screenshot-mobile.png) |
| **Creation Failure** | [Wallets record - creation failure desktop](./wallets-record.creation-failure.screenshot-desktop.png) | [Wallets record - creation failure tablet](./wallets-record.creation-failure.screenshot-tablet.png) | [Wallets record - creation failure mobile](./wallets-record.creation-failure.screenshot-mobile.png) |

## Interactions

- Submit form: [`app.flow.wallets.create`](../../../flows/wallets/wallets-create.flow.md#create-wallet)
