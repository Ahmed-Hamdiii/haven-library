# Haven Library — Library Management System

A responsive, multi-page library management prototype built with HTML5, CSS3, and vanilla JavaScript.

## Run locally
Open `index.html` in a modern browser. No build step or server is required. The Google Fonts and sample cover images use remote URLs; the app itself has no framework or runtime dependency.

## Demo roles
- **Member · Alex Morgan**: browse, search, filter, borrow, and return books.
- **Administrator**: add, edit, and delete books; inspect collection status; reset demo data.

Switch roles using the selector at the bottom of the sidebar.

## Data
Books, loans, and demo role preferences are persisted in `localStorage`. Choose **Manage library → Reset data** to restore the seeded collection.

## Notes
This is a front-end demonstration only. Demo role switching is not authentication or security. Borrowing is tracked locally in the current browser.
