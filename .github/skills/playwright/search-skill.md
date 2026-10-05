# Google Search Test

Use Playwright to verify that Google Search returns results for a query.

## Steps

1. Open `https://www.google.com`.
2. If a cookie consent dialog appears, accept or dismiss it.
3. Locate the search input by its accessible role or name.
4. Enter `Playwright` and submit the search.
5. Wait for the results page to load.
6. Verify the URL contains a non-empty `q` query parameter.
7. Verify the page contains visible search results related to Playwright.

## Requirements

- Prefer accessible locators such as `getByRole` and `getByLabel`.
- Avoid fixed delays; use Playwright assertions and automatic waiting.
- Capture a screenshot and useful diagnostics when the test fails.
- Account for optional cookie consent dialogs without making them mandatory.
