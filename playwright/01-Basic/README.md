# Playwright Automation — Basic Interview Questions & Answers

> A complete, interview-ready guide covering **Playwright fundamentals, architecture, locators, auto-waiting, actions, assertions, hooks, and CLI essentials**. Every answer includes a crisp **verbal summary** (what to say in an interview), key details, **modern TypeScript examples**, and common **interviewer traps**.

---

## Table of Contents

1. [Introduction & Architecture (Q1–Q7)](#1-introduction--architecture)
2. [Installation, Setup & CLI (Q8–Q12)](#2-installation-setup--cli)
3. [Locators & Selectors (Q13–Q18)](#3-locators--selectors)
4. [Auto-Waiting, Load States & Timeouts (Q19–Q22)](#4-auto-waiting-load-states--timeouts)
5. [Actions & Assertions (Q23–Q29)](#5-actions--assertions)
6. [Test Lifecycle, Hooks, Tags & Annotations (Q30–Q34)](#6-test-lifecycle-hooks-tags--annotations)
7. [Dialogs, Iframes, Tabs & Reporting (Q35–Q38)](#7-dialogs-iframes-tabs--reporting)
8. [Last-Minute Cheat Sheet](#8-last-minute-cheat-sheet)

---

## 1. Introduction & Architecture

### Q1. What is Playwright and why is it so popular?
**Short Interview Answer:**
Playwright is an open-source end-to-end (E2E) testing and browser automation framework developed by Microsoft. It enables fast, reliable, cross-browser testing across Chromium, Firefox, and WebKit using a single API, with built-in auto-waiting, web-first assertions, parallel execution, network interception, API testing, and rich debugging tools like Trace Viewer.

**Key reasons teams adopt Playwright:**
- **True cross-browser support:** Chromium (Chrome/Edge), Firefox, and WebKit (Safari engine).
- **Auto-waiting & web-first assertions:** Eliminates most `sleep` statements and flaky timing issues.
- **Fast isolated execution:** Uses lightweight `BrowserContext` objects instead of launching a new browser per test.
- **All-in-one toolkit:** Test runner, assertions, API testing (`APIRequestContext`), visual testing, codegen, UI Mode, and Trace Viewer built in.
- **Multi-language support:** TypeScript/JavaScript (primary), Python, Java, and .NET (C#).
- **Handles modern web apps:** Shadow DOM, iframes, multiple tabs/windows, SPAs, file uploads/downloads, and network mocking out of the box.

---

### Q2. Compare Playwright vs Selenium vs Cypress.
**Short Interview Answer:**
Selenium uses the HTTP-based W3C WebDriver protocol and has the widest legacy/ecosystem reach including real mobile via Appium. Cypress runs inside the browser event loop (great DX for JS devs, but limited multi-tab/cross-origin/WebKit support). Playwright runs out-of-process over a persistent WebSocket connection, combining high speed, strong auto-waiting, full multi-tab/iframe/cross-browser support, and native parallelism.

| Feature | Playwright | Selenium | Cypress |
| :--- | :--- | :--- | :--- |
| **Architecture** | Out-of-process via WebSocket (CDP / browser debug protocols) | HTTP-based W3C WebDriver protocol (request/response per command) | Runs inside the browser event loop |
| **Browsers** | Chromium, Firefox, WebKit | Chrome, Firefox, Safari, Edge, legacy | Chromium, Firefox, Edge (WebKit experimental) |
| **Languages** | TS/JS, Python, Java, .NET | Java, Python, C#, JS, Ruby, etc. | JavaScript / TypeScript only |
| **Auto-waiting** | Built-in actionability + web-first assertions | Explicit/Implicit waits (manual) | Built-in command retry |
| **Multi-tab / Multi-origin** | Native & easy | Supported (window handles) | Limited (no true multi-tab) |
| **Iframes & Shadow DOM** | Native (`frameLocator`, auto-piercing open Shadow DOM) | Verbose (`switchTo().frame()`, JS for Shadow DOM) | Needs workarounds / plugins |
| **Network Mocking** | Built-in (`page.route`) | Limited (requires CDP / proxy) | Built-in (`cy.intercept`) |
| **API Testing** | Built-in (`APIRequestContext`) | Needs external lib (RestAssured, Requests) | Built-in (`cy.request`) |
| **Parallel Execution** | Free & built-in (workers + sharding) | Needs Grid / TestNG / pytest-xdist | Free in CI needs orchestration or paid Cloud |
| **Debugging** | Trace Viewer, UI Mode, Inspector | Screenshots, logs, third-party tools | Time-travel Command Log |
| **Mobile** | Emulation + experimental Android | Real devices via Appium | Viewport emulation only |

**Follow-up: When would you still choose Selenium?**
When automating native mobile apps (Appium), testing legacy browsers (IE), or when an organization has a massive existing Selenium Grid/Java framework and team expertise.

---

### Q3. How does Playwright communicate with browsers internally?
**Short Interview Answer:**
Unlike Selenium, which sends a separate HTTP request over WebDriver for every single action, Playwright opens a single persistent **WebSocket** connection to each browser engine (Chrome DevTools Protocol for Chromium, and custom Playwright debugging protocols patched into Firefox and WebKit). This duplex connection drastically reduces latency, enables real-time browser event streaming (network, console, dialogs), and allows fast reliable control.

---

### Q4. What languages, browsers, OS, and execution modes does Playwright support?
- **Languages:** TypeScript, JavaScript, Python, Java, .NET (C#).
- **Browsers:** Chromium (Chrome, Edge, Brave), Firefox, WebKit (Safari engine), plus branded channels (`chrome`, `msedge`).
- **OS:** Windows, macOS, Linux (also official Docker images for Linux CI).
- **Modes:** Headed, Headless (new Chromium headless mode via `channel: 'chromium'`), Desktop & Mobile emulation (viewport, userAgent, deviceScaleFactor, touch).

---

### Q5. Explain the hierarchy: Browser → BrowserContext → Page → Frame → Locator.
**Short Interview Answer:**
- **`Browser`**: An instance of Chromium, Firefox, or WebKit (expensive to launch; usually one per worker).
- **`BrowserContext`**: An isolated incognito-like session inside a browser with its own cookies, localStorage, cache, and permissions (very cheap to create; one per test).
- **`Page`**: A single browser tab or popup window inside a `BrowserContext`.
- **`Frame`**: An HTML document inside a page (`page.mainFrame()` or child `<iframe>`).
- **`Locator`**: A lazy, auto-retrying reference to element(s) on a page/frame used to perform actions and assertions.

```ts
// Manual lifecycle (normally handled automatically by Playwright Test fixtures!)
const browser = await chromium.launch();
const context = await browser.newContext(); // Isolated session
const page = await context.newPage();       // Single tab
const button = page.getByRole('button', { name: 'Sign in' }); // Locator
await button.click();
await context.close();
await browser.close();
```

---

### Q6. What is BrowserContext isolation and why is it important?
**Short Interview Answer:**
Each test runs in a brand-new `BrowserContext`, which acts like a fresh incognito profile—zero shared cookies, localStorage, sessionStorage, or cache. Creating a context takes only milliseconds (much faster than launching a new browser process). This guarantees complete **test isolation**: one test's login state or cart items can never leak into or break another test, even when running in parallel.

---

### Q7. What is the difference between Headed and Headless mode?
- **Headless mode (`headless: true`, default):** Runs without a visible browser UI. Faster, uses less memory, ideal for CI/CD servers.
- **Headed mode (`headless: false` or `--headed`):** Opens a visible browser window so you can visually watch test execution during local debugging.

```bash
npx playwright test --headed
```

> **Note:** In modern Chromium, Playwright supports the full browser binary in headless mode so rendering closely matches headed mode.

---

## 2. Installation, Setup & CLI

### Q8. How do you install Playwright and initialize a new project?
```bash
npm init playwright@latest
```
This interactive command:
- Lets you choose TypeScript or JavaScript
- Creates `tests/` folder and `playwright.config.ts`
- Optionally adds a GitHub Actions CI workflow (`.github/workflows/playwright.yml`)
- Installs browser binaries (`npx playwright install`) and optionally OS dependencies (`npx playwright install-deps` on Linux)

To check your Playwright version:
```bash
npx playwright --version
```

---

### Q9. What are the key configuration options in `playwright.config.ts`?
```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,                 // Run tests inside a file in parallel
  forbidOnly: !!process.env.CI,        // Fail CI if test.only is accidentally left in
  retries: process.env.CI ? 2 : 0,     // Retry failed tests on CI
  workers: process.env.CI ? 2 : undefined, // Limit workers in CI or auto-detect locally
  timeout: 30_000,                     // Per-test timeout (default 30s)
  expect: {
    timeout: 5_000,                    // Assertion timeout (default 5s)
  },
  reporter: [['html'], ['list']],      // Test reporters
  use: {
    baseURL: 'https://example.com',    // Allows page.goto('/login')
    trace: 'on-first-retry',           // Capture trace on retry for debugging
    screenshot: 'only-on-failure',     // Screenshot when a test fails
    video: 'retain-on-failure',        // Keep video only for failing tests
    actionTimeout: 10_000,             // Max time for click/fill/etc.
    navigationTimeout: 30_000,         // Max time for goto/reload/etc.
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

---

### Q10. What are the most commonly used Playwright CLI commands?
```bash
npx playwright test                          # Run all tests
npx playwright test login.spec.ts            # Run a specific file
npx playwright test tests/auth/              # Run a folder
npx playwright test -g "valid login"         # Run tests matching title/tag regex
npx playwright test --grep @smoke            # Run only @smoke tagged tests
npx playwright test --grep-invert @slow      # Exclude @slow tests
npx playwright test --project=chromium       # Run on a specific browser project
npx playwright test --headed                 # Run with visible browser
npx playwright test --workers=4              # Override worker count
npx playwright test --retries=1              # Override retry count
npx playwright test --last-failed            # Re-run only tests that failed last run
npx playwright test --ui                     # Open interactive UI Mode
npx playwright test --debug                  # Open Playwright Inspector (step through)
npx playwright codegen https://example.com   # Record actions & generate locators
npx playwright show-report                   # Open HTML test report
npx playwright show-trace trace.zip          # Open saved Trace Viewer zip
```

---

### Q11. What is Playwright Codegen and what are its limitations?
**Short Interview Answer:**
Codegen (`npx playwright codegen <url>`) launches a browser and records user interactions as Playwright test code, automatically suggesting resilient role/label/text locators. It can also save authentication state (`--save-storage=auth.json`) or emulate devices (`--device="iPhone 14"`).

**Limitations:**
- Generates procedural scripts without Page Object Model, fixtures, or clean test data management.
- Does not generate meaningful business assertions automatically (though the toolbar lets you add visibility/text/value assertions).
- Can produce fragile chained locators on messy DOMs, so recorded code must always be refactored and reviewed.

---

### Q12. What is the difference between UI Mode, Playwright Inspector, and Trace Viewer?
| Tool | Command / Trigger | Best Used For |
| :--- | :--- | :--- |
| **UI Mode** | `npx playwright test --ui` | Local development: watch mode, time-travel snapshots, DOM pick, network/console tabs, re-run single test instantly. |
| **Playwright Inspector** | `npx playwright test --debug` or `await page.pause()` | Step-by-step live debugging (resume, step over, inspect live locator picker). |
| **Trace Viewer** | `npx playwright show-trace trace.zip` | Post-mortem debugging of **CI failures**: timeline filmstrip, action before/after DOM snapshots, network payloads, console logs, source code lines. |

---

## 3. Locators & Selectors

### Q13. What is a `Locator` vs `ElementHandle` (`page.$`)?
**Short Interview Answer:**
This is one of the most common Playwright interview questions. A **`Locator`** represents a *recipe* to find an element and is re-evaluated fresh on every action or assertion (with auto-waiting and strict mode). An **`ElementHandle`** (`page.$`) is a static reference to a single DOM node captured at one moment in time—if the DOM re-renders, it becomes stale and throws errors. `ElementHandle` is discouraged in modern Playwright.

| Feature | `Locator` (`page.locator`, `getByRole`) | `ElementHandle` (`page.$`, `page.$$`) |
| :--- | :--- | :--- |
| Evaluation | Lazy; re-resolved on every action/assertion | Eager; points to fixed DOM node |
| Auto-waiting | Yes (waits for element & actionability) | No |
| Strict Mode | Yes (fails if >1 element matches) | No (silently picks first element) |
| Stale element resistance | High (handles SPA re-renders) | Low (can become detached/stale) |
| Recommended? | **Always** | Discouraged / legacy |

---

### Q14. What are Playwright's built-in locators and their priority order?
**Short Interview Answer:**
Playwright recommends **user-facing locators** first because they reflect how real users and assistive technologies interact with the page and stay resilient when CSS/DOM structure changes.

**Recommended priority order:**
1. `page.getByRole()` — semantic ARIA roles (`button`, `link`, `textbox`, `checkbox`, `heading`, `combobox`, `row`, etc.)
2. `page.getByLabel()` — form controls linked to a `<label>`
3. `page.getByPlaceholder()` — inputs with placeholder text
4. `page.getByText()` — visible text content
5. `page.getByAltText()` — images (`alt` attribute)
6. `page.getByTitle()` — elements with a `title` attribute
7. `page.getByTestId()` — explicit test contract (`data-testid`, configurable via `testIdAttribute`)
8. CSS / XPath — last resort when no semantic locator or test ID exists

```ts
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByLabel('Email address').fill('user@example.com');
await page.getByPlaceholder('Search products...').fill('laptop');
await page.getByText('Order confirmed', { exact: true }).waitFor();
await page.getByAltText('Company Logo').click();
await page.getByTitle('Close dialog').click();
await page.getByTestId('checkout-btn').click();
```

---

### Q15. What is Strict Mode in Playwright and how do you handle multiple matches?
**Short Interview Answer:**
By default, Playwright locators operate in **Strict Mode**: if an action or single-element assertion matches **more than one element**, Playwright throws a strict mode violation error instead of silently clicking the wrong element. This catches ambiguous locators early.

**Ways to resolve strict mode violations:**
1. Narrow the locator with role options, `exact: true`, or scoping to a parent container (best).
2. Use `.filter()` with `has`, `hasNot`, `hasText`, or `hasNotText`.
3. Use positional helpers only when order truly matters: `.first()`, `.last()`, `.nth(index)`.

```ts
// Best: scope to parent container
await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();

// Good: filter by related text/element
await page.getByRole('row').filter({ hasText: 'John Doe' }).getByRole('button', { name: 'Edit' }).click();

// Positional (only if order is meaningful)
await page.getByRole('listitem').first().click();
await page.getByRole('listitem').nth(2).click();
await page.getByRole('listitem').last().click();
```

---

### Q16. How do CSS, XPath, and text selectors work in Playwright?
```ts
// CSS selector (default engine when string doesn't start with xpath= or //)
await page.locator('#username').fill('alice');
await page.locator('button.primary[type="submit"]').click();

// XPath selector (starts with // or xpath=)
await page.locator('//button[normalize-space()="Save"]').click();
await page.locator('xpath=//div[@class="card"]//span').textContent();

// Text selector
await page.locator('text=Sign up').click();          // substring, case-insensitive
await page.locator('text="Sign up"').click();        // exact match, case-sensitive
```

> **Interview Tip:** Prefer `getByRole`/`getByText`/`getByTestId` over XPath. XPath is brittle to DOM hierarchy changes and harder to read.

---

### Q17. Explain `.filter()`, `.and()`, and `.or()` locator combinators.
```ts
// filter() — narrow down elements containing specific text or child locator
const productCard = page
  .getByTestId('product-card')
  .filter({ hasText: 'iPhone 16' })
  .filter({ has: page.getByRole('button', { name: 'Add to cart' }) });

// hasNot / hasNotText — exclude items
const activeRows = page
  .getByRole('row')
  .filter({ hasNotText: 'Archived' });

// and() — element must match BOTH locators
const submitBtn = page.getByRole('button').and(page.getByTitle('Confirm'));

// or() — element matches EITHER locator (useful for conditional banners/dialogs)
const newEmailBtn = page.getByRole('button', { name: 'New email' });
const dialog = page.getByText('Confirm security settings');
await expect(newEmailBtn.or(dialog).first()).toBeVisible();
```

---

### Q18. How does Playwright handle Shadow DOM?
**Short Interview Answer:**
Playwright's standard locators (CSS, `getByRole`, `getByText`, etc.) **automatically pierce open Shadow DOM** roots without any special syntax or helper functions.

```ts
// Works directly even if <button> lives inside multiple nested open shadow roots!
await page.getByRole('button', { name: 'Accept' }).click();
await page.locator('my-custom-element button.confirm').click();
```

**Note / Interview Trap:**
- Standard locators pierce **open** shadow DOM automatically.
- **XPath** does *not* pierce Shadow DOM.
- **Closed** shadow DOM (`mode: 'closed'`) cannot be pierced by normal locators (though `addInitScript` can override `attachShadow` to force `open` mode during testing if needed).

---

## 4. Auto-Waiting, Load States & Timeouts

### Q19. What is Auto-Waiting and what are the actionability checks?
**Short Interview Answer:**
Before performing an action (like `click()`, `fill()`, or `check()`), Playwright automatically waits until the target element passes all required **actionability checks** within the timeout. If they pass early, Playwright proceeds immediately without wasting time.

**Actionability checks:**
| Check | Description | Example actions requiring it |
| :--- | :--- | :--- |
| **Attached** | Element is attached to the DOM | All actions |
| **Visible** | Non-empty bounding box and not `visibility: hidden` | `click`, `fill`, `hover`, `check` |
| **Stable** | Same bounding box for at least 2 consecutive animation frames | `click`, `hover`, `check`, `dblclick` |
| **Receives Events** | Not covered/obscured by another element (modal, loader, sticky header) at the hit point | `click`, `hover`, `check` |
| **Enabled** | Not disabled (`disabled` / `aria-disabled` rules) | `click`, `fill`, `check`, `selectOption` |
| **Editable** | Enabled and not `readonly` | `fill`, `clear`, `pressSequentially` |

---

### Q20. What are the different types of waits in Playwright? (And why avoid `waitForTimeout`?)
1. **Auto-waiting (implicit, built into actions):** `await page.getByRole('button').click()`
2. **Web-first assertions (best way to wait for UI state):** `await expect(locator).toBeVisible()`
3. **Explicit locator wait:** `await page.getByText('Loaded').waitFor({ state: 'visible' })`
4. **URL wait:** `await page.waitForURL('**/dashboard')`
5. **Network/Event waits:** `page.waitForResponse(...)`, `page.waitForRequest(...)`, `context.waitForEvent('page')`
6. **Custom polling wait:** `await expect.poll(async () => ...).toBe('READY')`
7. **Hard sleep (`page.waitForTimeout(3000)`):** **Anti-pattern!** It slows tests down when the app is fast and still fails when the app is slightly slower than 3s.

---

### Q21. Explain `load`, `domcontentloaded`, and `networkidle`. Why is `networkidle` discouraged?
- **`domcontentloaded`**: Fires as soon as HTML is parsed and deferred scripts execute (images/stylesheets may still load).
- **`load`** *(default for `page.goto()`)*: Fires when the entire page including stylesheets, images, and scripts has finished loading.
- **`networkidle`**: Waits until there are **no network connections for at least 500ms**.

**Why `networkidle` is discouraged:**
Modern apps often maintain polling requests, analytics beacons, WebSockets, or SSE connections, causing `networkidle` to hang until timeout or introduce flaky 500ms delays. Instead, wait for a specific visible element or API response (`await expect(heading).toBeVisible()`).

---

### Q22. Explain Playwright's timeout hierarchy.
| Timeout | Default | Where to Set | Applies To |
| :--- | :--- | :--- | :--- |
| **Global timeout** | `0` (none) | `config.globalTimeout` | Entire test run |
| **Test timeout** | `30_000 ms` | `config.timeout`, `test.setTimeout(ms)` | Single test including hooks & fixtures |
| **Expect timeout** | `5_000 ms` | `config.expect.timeout`, `{ timeout: ms }` | Web-first assertions (`expect(locator)`) |
| **Action timeout** | `0` (uses test timeout) | `use.actionTimeout`, `{ timeout: ms }` | `click`, `fill`, `hover`, etc. |
| **Navigation timeout** | `0` (uses test timeout) | `use.navigationTimeout`, `{ timeout: ms }` | `goto`, `reload`, `waitForURL` |

```ts
test('slow report export', async ({ page }) => {
  test.slow(); // Triples the test timeout (e.g., 30s -> 90s)
  // OR set explicitly:
  test.setTimeout(60_000);
  await page.getByRole('button', { name: 'Export' }).click({ timeout: 15_000 });
});
```

---

## 5. Actions & Assertions

### Q23. Difference between `fill()`, `pressSequentially()`, `press()`, and `clear()`?
- **`fill('hello')`**: Clears existing text and sets the value instantly via input events (fast, recommended for most forms).
- **`pressSequentially('hello', { delay: 100 })`**: Focuses and types character-by-character firing `keydown`/`keypress`/`keyup` events (use only for autocomplete, OTP inputs, or apps listening to individual keystrokes). *(Replaces deprecated `type()`.)*
- **`press('Enter')`**: Presses a single key or shortcut (`'Control+A'`, `'Shift+Tab'`).
- **`clear()`**: Clears an input field (equivalent to `fill('')`).

---

### Q24. Useful `click()` options and mouse interactions?
```ts
const btn = page.getByRole('button', { name: 'Menu' });

await btn.click();                               // Left click
await btn.click({ button: 'right' });            // Right click (context menu)
await btn.dblclick();                            // Double click
await btn.hover();                               // Hover
await btn.click({ modifiers: ['Shift'] });       // Shift + Click
await btn.click({ position: { x: 10, y: 10 } }); // Specific offset
await btn.click({ force: true });                // Skip actionability checks (use sparingly!)
await btn.click({ trial: true });                // Verify actionability without actually clicking
```

---

### Q25. How do you handle checkboxes, radio buttons, and dropdowns?
```ts
// Checkbox / Radio
await page.getByLabel('Remember me').check();
await page.getByLabel('Remember me').uncheck();
await page.getByLabel('Subscribe').setChecked(true); // Idempotent (safe regardless of current state)
await expect(page.getByLabel('Remember me')).toBeChecked();

// Native <select> dropdown
await page.getByLabel('Country').selectOption('US');                    // by value or label
await page.getByLabel('Country').selectOption({ label: 'India' });      // by visible label
await page.getByLabel('Country').selectOption({ index: 2 });            // by index
await page.getByLabel('Skills').selectOption(['js', 'ts']);             // multi-select

// Custom dropdown (div/button/ul — NOT a native <select>)
await page.getByRole('combobox', { name: 'Role' }).click();
await page.getByRole('option', { name: 'Admin' }).click();
```

---

### Q26. Explain Hard vs Soft vs Polling vs Retrying assertions.
- **Hard assertion (`expect`)**: Stops test immediately on failure.
- **Soft assertion (`expect.soft`)**: Records failure but **continues executing** the rest of the test; marks the test failed at the end if any soft assertion failed.
- **Polling assertion (`expect.poll`)**: Repeatedly runs a callback returning a value until it matches (great for API polling or async non-DOM conditions).
- **Retrying block (`expect().toPass()`)**: Retries an entire block of statements/assertions until all pass without throwing.

```ts
// Soft assertions — check all fields before failing
await expect.soft(page.getByTestId('name')).toHaveText('Alice');
await expect.soft(page.getByTestId('email')).toHaveText('alice@example.com');
// Note: optionally stop early if soft errors exist (inside test(..., async ({ page }, testInfo) => ...)):
expect(testInfo.errors).toHaveLength(0);

// Polling assertion — poll API until status is READY
await expect.poll(async () => {
  const res = await request.get('/api/jobs/123');
  return (await res.json()).status;
}, { timeout: 15_000, intervals: [500, 1000, 2000] }).toBe('READY');

// toPass() — retry a multi-step assertion block
await expect(async () => {
  const res = await request.get('/api/health');
  expect(res.status()).toBe(200);
}).toPass({ timeout: 10_000 });
```

---

### Q27. What is the difference between Web-First assertions and Generic assertions? *(Classic Trap!)*
**Short Interview Answer:**
Web-first assertions (`await expect(locator).toBeVisible()`) **automatically retry** until the condition becomes true or `expect.timeout` (5s) expires. Generic assertions (`expect(await locator.isVisible()).toBe(true)`) evaluate **only once** at that instant and fail immediately if the UI is still updating.

```ts
// ✅ GOOD — Web-first (auto-retries up to 5s)
await expect(page.getByText('Saved!')).toBeVisible();
await expect(page.getByTestId('count')).toHaveText('5');

// ❌ BAD — Non-retrying (flaky! checks only once)
expect(await page.getByText('Saved!').isVisible()).toBe(true);
expect(await page.getByTestId('count').textContent()).toBe('5');
```

---

### Q28. Difference between `textContent()`, `innerText()`, `innerHTML()`, `inputValue()`, and `getAttribute()`?
| Method | Returns | Example |
| :--- | :--- | :--- |
| `textContent()` | Raw text of element & descendants, **including hidden** text (`display: none`) | `<div>Hi <span hidden>secret</span></div>` → `"Hi secret"` |
| `innerText()` | **Visible, rendered** text only (respects CSS & line breaks) | `<div>Hi <span hidden>secret</span></div>` → `"Hi"` |
| `innerHTML()` | Raw HTML markup inside the element | `"Hi <span hidden=\"\">secret</span>"` |
| `inputValue()` | Current value of `<input>`, `<textarea>`, or `<select>` | `"user@example.com"` |
| `getAttribute('href')` | Value of an HTML attribute (or `null`) | `"/dashboard"` |

---

### Q29. Common locator assertions interviewers expect you to know
```ts
await expect(locator).toBeVisible();
await expect(locator).toBeHidden();
await expect(locator).toBeAttached();
await expect(locator).toBeEnabled();
await expect(locator).toBeDisabled();
await expect(locator).toBeEditable();
await expect(locator).toBeChecked();
await expect(locator).toBeFocused();
await expect(locator).toHaveText('Exact text');
await expect(locator).toContainText('Partial');
await expect(locator).toHaveValue('abc');
await expect(locator).toHaveAttribute('aria-expanded', 'true');
await expect(locator).toHaveClass(/active/);
await expect(locator).toHaveCSS('color', 'rgb(0, 128, 0)');
await expect(locator).toHaveCount(5);
await expect(page).toHaveURL(/\/dashboard/);
await expect(page).toHaveTitle('Dashboard | MyApp');
```

---

## 6. Test Lifecycle, Hooks, Tags & Annotations

### Q30. Explain Playwright test hooks and their execution order.
```ts
test.describe('Checkout Flow', () => {
  test.beforeAll(async () => {
    // Runs ONCE per worker before tests in this describe block
  });

  test.beforeEach(async ({ page }) => {
    // Runs BEFORE each test
    await page.goto('/checkout');
  });

  test('applies coupon', async ({ page }) => { /* ... */ });
  test('removes item', async ({ page }) => { /* ... */ });

  test.afterEach(async ({ page }, testInfo) => {
    // Runs AFTER each test (even if it failed)
    if (testInfo.status !== testInfo.expectedStatus) {
      console.log(`Failed: ${testInfo.title}`);
    }
  });

  test.afterAll(async () => {
    // Runs ONCE per worker after all tests in this describe block
  });
});
```
**Order:** `beforeAll` → (`beforeEach` → `test 1` → `afterEach`) → (`beforeEach` → `test 2` → `afterEach`) → `afterAll`.

> **Interview Trap:** In Playwright, you **cannot** use the test-scoped `page` fixture inside `beforeAll` / `afterAll`. Create a browser context manually (`browser.newContext()`) if needed, and always close it in `afterAll`.

---

### Q31. Explain annotations: `skip`, `only`, `fixme`, `fail`, `slow`, and `step`.
| Annotation | Behavior |
| :--- | :--- |
| `test.skip()` | Skips the test (can also be conditional: `test.skip(browserName === 'webkit', 'Reason')`). |
| `test.only()` | Runs only this test locally (block in CI with `forbidOnly: true`). |
| `test.fixme()` | Marks a broken test to be skipped until fixed (clearly communicates known bug). |
| `test.fail()` | Marks a test as **expected to fail**; passes if it fails, fails if it unexpectedly passes! |
| `test.slow()` | Triples the test timeout for that test. |
| `test.step('name', async () => {})` | Groups actions into readable steps inside HTML reports and Trace Viewer. |

---

### Q32. How do you tag tests and filter them from the CLI?
```ts
// Recommended modern syntax (Playwright 1.42+)
test('user can login', { tag: ['@smoke', '@auth'] }, async ({ page }) => {
  // ...
});

// Inline in title also works:
test('user can logout @smoke', async ({ page }) => {
  // ...
});
```
```bash
npx playwright test --grep @smoke
npx playwright test --grep "@smoke|@critical"
npx playwright test --grep @regression --grep-invert @slow
```

---

### Q33. What are `test.describe.configure()` execution modes?
- `default`: Tests inside the `describe` block run sequentially in one worker unless `fullyParallel: true`.
- `parallel`: Tests inside the block can run concurrently across multiple workers.
- `serial`: Tests run sequentially in one worker; if one test fails, all remaining tests in the block are skipped (on retry, the whole serial group retries together). *Use sparingly—independent tests are always preferred.*

```ts
test.describe.configure({ mode: 'parallel', retries: 1 });
```

---

### Q34. Why is forgetting `await` a classic Playwright bug?
Most Playwright APIs (`goto`, `click`, `fill`, `expect(locator).toBeVisible()`) return **Promises** (asynchronous). Forgetting `await` causes the test to move on or finish **before** the action/assertion completes, producing silent false positives or race-condition failures (e.g., `"Target page, context or browser has been closed"`).

**How to prevent it:** Enable TypeScript + ESLint rule `@typescript-eslint/no-floating-promises` in your repo so missing `await`s fail lint/CI immediately.

---

## 7. Dialogs, Iframes, Tabs & Reporting

### Q35. How do you handle JavaScript alerts, confirms, and prompts?
Playwright **auto-dismisses** dialogs by default so tests never hang. To verify message text, accept, or enter prompt text, register a listener **before** triggering the action:

```ts
page.once('dialog', async (dialog) => {
  expect(dialog.type()).toBe('prompt');
  expect(dialog.message()).toContain('Enter your name');
  await dialog.accept('Alice'); // or dialog.dismiss()
});
await page.getByRole('button', { name: 'Rename' }).click();
```

---

### Q36. How do you handle iframes in Playwright?
Use **`page.frameLocator()`** (recommended—supports auto-waiting, strict mode, and chaining for nested iframes):

```ts
const frame = page.frameLocator('#payment-iframe');
await frame.getByLabel('Card number').fill('4242424242424242');

// Nested iframe
const innerBtn = page
  .frameLocator('#outer')
  .frameLocator('#inner')
  .getByRole('button', { name: 'Confirm' });
await innerBtn.click();
```
*(Older alternative: `page.frame({ name: '...' })` returns a `Frame | null` snapshot without auto-waiting.)*

---

### Q37. How do you handle multiple tabs and popup windows?
Start listening for the `'page'` event on the `context` **before** clicking, using `Promise.all` to avoid race conditions:

```ts
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.getByRole('link', { name: 'Open Help Center' }).click(),
]);

await newPage.waitForLoadState();
await expect(newPage).toHaveURL(/help\.example\.com/);
await newPage.close();
// Continue working on original `page`
```

---

### Q38. What built-in reporters exist and how do you attach screenshots/videos on failure?
**Built-in reporters:** `list`, `line`, `dot`, `html`, `json`, `junit`, `blob` (for merging sharded CI runs), `github` (PR annotations).

```ts
// playwright.config.ts
reporter: [
  ['list'],
  ['html', { open: 'never' }],
  ['junit', { outputFile: 'test-results/junit.xml' }],
],
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'on-first-retry',
},
```

---

## 8. Last-Minute Cheat Sheet

| Topic | Remember This One-Liner |
| :--- | :--- |
| Architecture | WebSocket persistent connection (faster than Selenium's HTTP WebDriver) |
| Isolation | Fresh `BrowserContext` per test (ms overhead, zero state leak) |
| Best Locator | `getByRole()` → `getByLabel()` → `getByPlaceholder()` → `getByText()` → `getByTestId()` |
| Strict Mode | Throws if a locator matches >1 element |
| Actionability | Attached, Visible, Stable, Receives Events, Enabled, Editable |
| Assertions | Always use web-first `await expect(locator).toBeVisible()` (auto-retries) |
| Never Use | `page.waitForTimeout()`, `ElementHandle` (`page.$`), `networkidle` (prefer UI/API waits) |
| Dialogs/Popups | Register listener (`once('dialog')` / `Promise.all([waitForEvent('page'), click])`) **before** triggering |
| Iframes | `page.frameLocator()` (lazy + auto-waiting + chainable) |
| Shadow DOM | Pierced automatically by standard locators (not XPath, not closed shadow root) |
| Debug CI | Trace Viewer (`trace: 'on-first-retry'`) |
