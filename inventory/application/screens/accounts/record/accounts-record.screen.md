# Accounts Record

- ID: `app.screen.accounts.record`
- Purpose: Create a new bank account — account number (IBAN), name, description, currency, and opened-at date.
- Layout: [`app.layout.main`](../../../layouts/main.layout.md#main-layout)
- States: Default, Validation Error, Submitting, Creation Failure

## Penpot Reference

Penpot reference file: [penpot.budget.bank-account-record](../../../../../penpot/budget/screens/bank-account-record.penpot.md#bank-account-record)

## States

| State | Reached When | Visible Content and Copy | Controls and Regions |
|---|---|---|---|
| **Default** | Opening the account creation screen. | The content area shows the heading "New bank account" and a single-column form with fields in order: "Account number", "Name", "Description" (multiline), "Currency" (select showing "Polski zloty" for PLN), and "Opened at" (date field). | Form fields; Save submit button with a save icon below the fields, disabled while the form is unchanged or invalid. |
| **Validation Error** | Entering invalid values in the form. | Validation error text appears in the form below invalid inputs. Account number must match `XXYY YYYY YYYY YYYY YYYY YYYY YYYY` ("Has to match format XXYY YYYY YYYY YYYY YYYY YYYY YYYY, where X is letter and Y is a number"); Name is required and must be 3–100 characters; Description is required and must be 3–255 characters; Currency is required; Opened at is required ("Field is required") and must be a past date ("Has to be a date in past"). | Save stays disabled while validation errors exist. |
| **Submitting** | While the save request is in progress. | The Save button shows a loading indicator and the form remains on screen. | Form fields remain visible; Save is in loading state. |
| **Creation Failure** | When saving fails. | An error snackbar shows "Could not create bank account"; the user remains on the "New bank account" screen with the entered values intact. On success, a snackbar shows "Bank account created" and the application returns to the accounts list. | Entered values stay in the form. |

## Components

- [`mui.component.typography`](../../../../3rd_party/mui/typography.component.md#typography)
- [`mui.component.text-field`](../../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.component.select`](../../../../3rd_party/mui/select.component.md#select)
- [`mui.component.button`](../../../../3rd_party/mui/button.component.md#button)

## Screenshots

Every documented state must be captured at all configured viewport types (desktop, tablet, mobile). Captured screenshots are linked below; states not yet captured are marked accordingly.

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| **Default** | [Accounts record - default desktop](./accounts-record.screenshot-desktop.png) | [Accounts record - default tablet](./accounts-record.screenshot-tablet.png) | [Accounts record - default mobile](./accounts-record.screenshot-mobile.png) |
| **Validation Error** | [Accounts record - validation error desktop](./accounts-record.validation-error.screenshot-desktop.png) | [Accounts record - validation error tablet](./accounts-record.validation-error.screenshot-tablet.png) | [Accounts record - validation error mobile](./accounts-record.validation-error.screenshot-mobile.png) |
| **Submitting** | [Accounts record - submitting desktop](./accounts-record.submitting.screenshot-desktop.png) | [Accounts record - submitting tablet](./accounts-record.submitting.screenshot-tablet.png) | [Accounts record - submitting mobile](./accounts-record.submitting.screenshot-mobile.png) |
| **Creation Failure** | [Accounts record - creation failure desktop](./accounts-record.creation-failure.screenshot-desktop.png) | [Accounts record - creation failure tablet](./accounts-record.creation-failure.screenshot-tablet.png) | [Accounts record - creation failure mobile](./accounts-record.creation-failure.screenshot-mobile.png) |

## Interactions

- Submit form: [`app.flow.accounts.create`](../../../flows/accounts/accounts-create.flow.md#create-account)
