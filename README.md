# AI Playwright Framework

This directory contains a basic Playwright test framework scaffold.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers:

```bash
npx playwright install
```

3. Run tests:

```bash
npm test
```

4. Open the HTML report:

```bash
npm run open:report
```

## Structure

- `playwright.config.js` — Playwright configuration
- `tests/` — test files and page objects

## Notes

- Base URL is set to `https://example.com`
- Tests run across Chromium, Firefox, and WebKit by default
