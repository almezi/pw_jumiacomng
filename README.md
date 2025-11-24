# pw-jumiacomng

End-to-end tests for the Jumia Nigeria website using Microsoft Playwright Test.

These tests are written in TypeScript and executed with the Playwright test runner. Reports are generated in HTML and stored locally after each run.

## Stack

- Language: TypeScript (executed by Playwright without a separate build step)
- Runtime: Node.js
- Test framework: `@playwright/test`
- Package manager: npm (repo includes `package-lock.json`)
- Config: `playwright.config.ts`

## Requirements

- Node.js: TODO — confirm the exact version. Playwright currently supports Active LTS versions (Node 18+ recommended).
- npm (comes with Node.js)
- Browsers for Playwright (installed via `npx playwright install`)

Optional (Linux): system dependencies for browsers via `npx playwright install --with-deps`.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Install Playwright browsers (first run only or when updating Playwright):

   ```bash
   npx playwright install
   # On Linux, you may need system deps:
   # npx playwright install --with-deps
   ```

3. Run the test suite (headless by default):

   ```bash
   npm test
   ```

4. View the HTML report (after a run that generated results):

   ```bash
   npx playwright show-report
   # or
   npm run test:report
   ```

## npm Scripts

Defined in `package.json`:

- `npm test` — run all Playwright tests headless
- `npm run test:headed` — run tests in headed mode
- `npm run test:debug` — open Playwright inspector and run tests in debug mode
- `npm run test:chrome` — run only the `chromium` project
- `npm run test:report` — run tests and then open the HTML report
- `npm run test:ui` — use the Playwright UI mode

## Configuration

Key settings live in `playwright.config.ts`:

- `testDir: "./tests"` — all specs in `tests` are discovered
- `reporter: "html"` — HTML reports to `playwright-report/`
- `use.baseURL: "https://playwright.dev/"` — default base URL in config
- Retries, workers, and other options are adjusted when `CI` env var is set
- Projects configured:
  - `setup` project (matches `*.setup.ts` files) — used as a dependency for other projects
  - `chromium` project — desktop Chrome profile with clipboard permissions
  - Firefox and WebKit project stanzas are present but commented out

Notes:

- The example tests currently navigate directly to full URLs (e.g. `https://www.jumia.com.ng/`) instead of relying on `use.baseURL`. You can refactor tests to use `baseURL` via `page.goto('/')` and update `baseURL` accordingly in `playwright.config.ts` if desired.
- The `setup` project is configured but there are no `*.setup.ts` files present. You may add one for global setup tasks or remove the project from the config. TODO — decide whether a setup project is needed.

## Environment Variables

- `CI` — when set (e.g., on CI servers), Playwright config enables retries and limits workers to 1.
- `.env` support: `playwright.config.ts` contains commented code to load environment variables via `dotenv`.

  To enable it:

  1. Install dotenv (if you plan to use it):

     ```bash
     npm install dotenv --save-dev
     ```

  2. Uncomment the dotenv lines in `playwright.config.ts` and create an `.env` (or `.env.local`) file.

  TODO — define which env vars should be supported (e.g., `BASE_URL`, credentials for test accounts, feature flags).

## Running Tests

- Headless (default): `npm test`
- Headed mode: `npm run test:headed`
- Debug with inspector: `npm run test:debug`
- UI Mode: `npm run test:ui`
- Single project (Chromium): `npm run test:chrome`
- Open latest report: `npx playwright show-report`

Artifacts:

- HTML report: `playwright-report/`
- Raw output: `test-results/`
- Traces (on first retry): available per failed test when retries occur; can be opened with `npx playwright show-trace <trace.zip>`

## Tests Overview

Example specs in `tests/`:

- `homepage.spec.ts`
  - Visits `https://www.jumia.com.ng/`
  - Verifies page title contains "Jumia Nigeria"
  - Attempts newsletter subscription flow (handles popups and consent banners)

- `example.spec.ts` — example scaffold (content TBD if present)

Note: Tests interacting with live production sites can be flaky due to content changes, rate limits, or anti-bot measures. Consider using a stable staging environment and a controlled `baseURL` when available. TODO — confirm the target environment (prod vs staging) and stabilize selectors as needed.

## Project Structure

```
pw-jumiacomng/
├─ package.json
├─ package-lock.json
├─ playwright.config.ts
├─ tests/
│  ├─ homepage.spec.ts
│  └─ example.spec.ts
├─ playwright-report/           # generated HTML reports
├─ test-results/                # generated test artifacts
├─ node_modules/
└─ .gitignore
```

## Setup Tips

- To run Firefox or WebKit projects, uncomment their sections in `playwright.config.ts` and ensure browsers are installed.
- On CI:
  - Set `CI=1` in the environment to enable CI-specific behavior (retries, single worker).
  - Persist the `playwright-report/` or `test-results/` directory as an artifact if you want to review results.

## License

This project is licensed under the ISC License — see `package.json` for details. TODO — add a dedicated `LICENSE` file if required by your processes.

## TODOs

- Confirm and document the required Node.js version.
- Decide on and document environment variables (e.g., `BASE_URL`) and enable dotenv loading if needed.
- Decide whether to keep the `setup` project; if so, add a `*.setup.ts` file with global setup logic.
- Unify `baseURL` and test navigation strategy (full URLs vs `page.goto('/')`).
- Add a `LICENSE` file mirroring the ISC license.
