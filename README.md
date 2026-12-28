# Smartcoder Cashflow Management System

A lightweight, browser-based cashflow tracker for recording income and
expenses, viewing transaction history, and monitoring basic financial
summaries. The project is built with HTML, CSS, and vanilla JavaScript
as a practical demonstration of front-end web development fundamentals.

## Overview

The application provides a simple dashboard for tracking money received
and money spent. Users can add income or expense transactions, assign
each transaction to a category, and view automatically updated totals in
Nigerian Naira (₦).

**Project status:** Front-end prototype / learning project. Transaction
data is currently held in memory and is not saved permanently.

## Features

-   **Financial overview:** Displays total income, total expenses, and
    net balance.
-   **Add transactions:** Records a transaction name, type, category,
    and amount.
-   **Income and expense types:** Supports both income and expense
    records.
-   **Category selection:** Shows separate category lists depending on
    the selected transaction type.
-   **Transaction history:** Displays recorded transactions in a table.
-   **Delete transactions:** Removes a selected transaction and
    refreshes the summary.
-   **Automatic calculations:** Recalculates income, expenses, and net
    balance after additions and deletions.
-   **Transaction count:** Displays the number of transactions currently
    in memory.
-   **Input validation:** Checks that a transaction name is supplied and
    that the amount is a valid number greater than zero.
-   **Naira formatting:** Uses the browser's `Intl.NumberFormat` API
    with the `en-NG` locale and `NGN` currency.
-   **Form controls:** Allows the transaction form to be shown, hidden,
    reset, or cancelled.
-   **Responsive layout:** Uses CSS Grid, Flexbox, and media queries to
    adapt the dashboard to smaller screens.

## Technologies Used

  -----------------------------------------------------------------------
  Technology                          Purpose
  ----------------------------------- -----------------------------------
  HTML5                               Page structure, dashboard sections,
                                      form controls, and transaction
                                      table

  CSS3                                Layout, styling, visual states, and
                                      responsive behaviour

  JavaScript (Vanilla)                Form handling, DOM updates,
                                      validation, transaction management,
                                      and calculations

  Browser Intl API                    Formatting monetary values as
                                      Nigerian Naira
  -----------------------------------------------------------------------

No front-end framework, external JavaScript library, backend service, or
database is currently required.

## Project Structure

``` text
project-folder/
├── index.html       # Application page and interface structure
├── style.css        # Dashboard styling and responsive layout
└── cashflow.js      # Application logic and transaction calculations
```

> The JavaScript filename in the project is `cashflow.js`. If your local
> file has a different name, update the script reference in `index.html`
> or rename the file to match.

## Getting Started

This is a static front-end project. You can run it locally without
installing packages.

1.  Download or clone the repository.
2.  Keep `index.html`, `style.css`, and `cashflow.js` in the same
    project folder.
3.  Confirm that the JavaScript file path in `index.html` matches the
    actual filename.
4.  Open `index.html` in a modern web browser.
5.  Select **Add Transaction**, enter the transaction details, and save.

A local development server or editor extension such as VS Code Live
Server can also be used, but is not required for the current
implementation.

## How It Works

1.  The user opens the transaction form.
2.  The user selects **Income** or **Expenses**.
3.  The interface displays the category selector for the selected
    transaction type.
4.  On submission, JavaScript validates the name and amount and creates
    a transaction object.
5.  The transaction object is added to the in-memory `transactions`
    array.
6.  The transaction table and financial summary are re-rendered.
7.  When a transaction is deleted, the array is filtered and the table
    and totals are recalculated.

The net balance is calculated as:

``` text
Net Balance = Total Income - Total Expenses
```

## Current Limitations

The following limitations reflect the supplied implementation:

-   **No permanent storage:** Transactions are stored in a JavaScript
    array. Refreshing or closing the page clears the records.
-   **Single-session, single-browser use:** There is no shared account
    or synchronisation between users or devices.
-   **No backend or database:** The application does not send records to
    a server or store them in a database.
-   **No authentication or user roles:** Anyone with access to the page
    can use the interface; there are no user accounts.
-   **No transaction editing:** Existing transactions can be deleted,
    but there is no edit/update workflow.
-   **No search, filtering, or sorting:** The transaction history does
    not currently provide these controls.
-   **Limited reporting:** The dashboard shows overall totals but does
    not provide date-based reports, charts, exports, or category
    breakdowns.
-   **Single currency:** Amounts are formatted in Nigerian Naira;
    multi-currency entry and conversion are not implemented.
-   **Basic validation:** Validation covers the transaction name and
    positive numeric amount. More comprehensive validation and
    user-friendly inline error messages could be added.
-   **No automated test suite:** No unit, integration, or end-to-end
    tests are included in the supplied files.

This prototype should not be treated as a secure financial record system
or used as the sole source of business or accounting records.

## Recommended Improvements

The project can be developed further in stages:

### 1. Data persistence

-   Add `localStorage` or IndexedDB for basic browser-based persistence.
-   For a multi-user application, introduce a backend API and a database
    such as MySQL or PostgreSQL.
-   Add backup and restore capabilities.

### 2. Transaction management

-   Support editing and updating existing transactions.
-   Add search, filtering by type/category/date, and sorting.
-   Record transaction dates and optional descriptions or reference
    notes.
-   Add a confirmation step before deletion.

### 3. Reporting and insights

-   Add monthly and yearly summaries.
-   Show spending by category.
-   Introduce charts for income, expenses, and balance trends.
-   Support CSV or Excel export and printable reports.

### 4. Validation and usability

-   Replace basic alerts with accessible inline validation and feedback.
-   Improve empty states and success/error messages.
-   Review keyboard navigation, labels, contrast, and screen-reader
    accessibility.
-   Add clearer date, amount, and category handling.

### 5. Security and reliability

-   If a backend is introduced, implement authentication and
    authorisation.
-   Validate all submitted data on the server as well as in the browser.
-   Add automated tests and error handling.
-   Use secure deployment practices and protect user financial data.

## Learning Outcomes

The current implementation provides practical experience with:

-   Selecting and updating HTML elements through the DOM.
-   Handling form submissions and browser events.
-   Creating and using JavaScript functions.
-   Representing transactions with objects and arrays.
-   Using conditionals, loops, and array methods such as `forEach()` and
    `filter()`.
-   Validating user input.
-   Formatting currency with the `Intl.NumberFormat` API.
-   Updating interface content dynamically.
-   Building responsive layouts with CSS Grid, Flexbox, and media
    queries.

## Contributing

Contributions and suggestions are welcome. A useful contribution should
describe the issue or improvement, explain the proposed change, and
include steps to test it. For larger changes, consider opening an issue
before submitting a pull request.

## License

No license is specified in the supplied project files. Add a `LICENSE`
file before distributing the project for reuse. Until a license is
added, do not assume that the repository grants permission to reuse,
modify, or redistribute its contents.

## Acknowledgement

**Smartcoder Digital Academy**\
Cashflow Management System
