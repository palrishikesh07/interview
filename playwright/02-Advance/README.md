# Playwright Automation — Advanced Interview Questions & Answers

> Deep-dive interview preparation for **Senior QA, SDET, and Automation Lead** roles. Covers **fixtures, Page Object & Component architecture, authentication & `storageState`, parallelism & sharding, network mocking, CDP, Clock API, visual/ARIA/accessibility testing, CI/CD, Docker, custom reporters, and performance optimization**.

---

## Table of Contents

1. [Fixtures & Custom Matchers (Q1–Q5)](#1-fixtures--custom-matchers)
2. [Framework Architecture & Design Patterns (Q6–Q9)](#2-framework-architecture--design-patterns)
3. [Authentication & State Management (Q10–Q13)](#3-authentication--state-management)
4. [Parallelism, Sharding, Projects & Flake Control (Q14–Q19)](#4-parallelism-sharding-projects--flake-control)
5. [Network Interception, HAR, WebSockets, Clock & CDP (Q20–Q26)](#5-network-interception-har-websockets-clock--cdp)
6. [Visual, Accessibility, ARIA & Component Testing (Q27–Q31)](#6-visual-accessibility-aria--component-testing)
7. [CI/CD, Docker, Reporting, Performance & Modern Playwright (Q32–Q38)](#7-cicd-docker-reporting-performance--modern-playwright)
8. [Last-Minute Cheat Sheet](#8-last-minute-cheat-sheet)

---

## 1. Fixtures & Custom Matchers

### Q1. What are Fixtures in Playwright and what are the built-in ones?
**Short Interview Answer:**
Fixtures are Playwright's dependency-injection mechanism that set up the environment needed for each test and **automatically tear it down** afterward. Built-in fixtures include:
- **Test-scoped:** `page`, `context`, `request`
- **Worker-scoped:** `browser`, `browserName`

Unlike `beforeEach`/`afterEach` hooks, fixtures are **lazy** (only created for tests that request them), **reusable across files**, **composable** (one fixture can depend on another), and guarantee cleanup even when a test throws.

---

### Q2. Explain Test-scoped vs Worker-scoped vs Automatic vs Option fixtures.
| Fixture Type | Lifecycle | Use Case |
| :--- | :--- | :--- |
| **Test-scoped** *(default)* | Created & torn down **per test** | `page`, `loginPage`, temporary test record created via API |
| **Worker-scoped** (`{ scope: 'worker' }`) | Created **once per worker**, shared across tests in that worker | Database connection pool, unique worker user account, read-only token |
| **Automatic** (`{ auto: true }`) | Runs for every test **without being listed** in test parameters | Console error listener, analytics blocker, timing telemetry |
| **Option** (`{ option: true }`) | Configurable value overridden via `test.use()` or `playwright.config.ts` | Default user role, feature flag, API version |

```ts
import { test as base } from '@playwright/test';

type MyFixtures = {
  userRole: string;
  autoFailOnConsoleError: void;
};
type WorkerFixtures = {
  workerToken: string;
};

export const test = base.extend<MyFixtures, WorkerFixtures>({
  userRole: ['viewer', { option: true }],

  workerToken: [async ({ playwright }, use, workerInfo) => {
    const api = await playwright.request.newContext();
    const res = await api.post('/auth/login', {
      data: { user: `worker-${workerInfo.workerIndex}` },
    });
    const { token } = await res.json();
    await use(token); // Everything BEFORE use() is setup; AFTER is teardown
    await api.dispose();
  }, { scope: 'worker' }],

  autoFailOnConsoleError: [async ({ page }, use) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await use();
    if (errors.length) {
      throw new Error(`Uncaught page errors:\n${errors.join('\n')}`);
    }
  }, { auto: true }],
});
```

---

### Q3. How do custom fixtures replace `beforeEach`/`afterEach` and inject Page Objects?
```ts
// fixtures/app.fixture.ts
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

type Pages = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});

export { expect };
```
```ts
// tests/login.spec.ts — clean, zero boilerplate `new LoginPage(page)`!
import { test, expect } from '../fixtures/app.fixture';

test('user can sign in', async ({ loginPage, dashboardPage }) => {
  await loginPage.goto();
  await loginPage.login('alice@example.com', 'Secret123!');
  await expect(dashboardPage.welcomeBanner).toBeVisible();
});
```

---

### Q4. What are `mergeTests` and `mergeExpects`?
When different teams/domains define their own fixtures (e.g., `authTest`, `dbTest`, `apiTest`), `mergeTests` combines them cleanly into a single `test` object without inheritance chains or conflicts.

```ts
import { mergeTests, mergeExpects } from '@playwright/test';
import { test as authTest, expect as authExpect } from './auth.fixture';
import { test as apiTest, expect as apiExpect } from './api.fixture';

export const test = mergeTests(authTest, apiTest);
export const expect = mergeExpects(authExpect, apiExpect);
```

---

### Q5. How do you create custom assertions with `expect.extend()`?
```ts
import { expect as baseExpect } from '@playwright/test';

export const expect = baseExpect.extend({
  async toHavePositiveBalance(locator) {
    const text = (await locator.textContent()) ?? '';
    const amount = Number(text.replace(/[^0-9.-]/g, ''));
    const pass = !Number.isNaN(amount) && amount > 0;
    return {
      pass,
      message: () => `Expected positive balance, received "${text}"`,
    };
  },
});
```

---

## 2. Framework Architecture & Design Patterns

### Q6. How do you implement Page Object Model (POM) cleanly in Playwright?
**Best Practices:**
- Keep **locators** as `readonly Locator` initialized in the constructor.
- Keep **business actions** (`login()`, `addToCart()`) in page classes, **NOT** generic assertions (`expect()` belongs mostly in tests, or explicit `verifyLoaded()` methods).
- Return `Locator`s or navigate cleanly; keep page objects small and focused.
- Inject page objects via custom fixtures rather than instantiating them inside every test.

```ts
export class LoginPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.submitButton = page.getByRole('button', { name: 'Sign in' });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
```

---

### Q7. POM vs Component Objects — how do you scale to 500+ tests?
As apps grow, a single `DashboardPage` becomes a 1,000-line "God Object".
- **Component Objects** model reusable UI widgets (Navbar, DataTable, Modal, DatePicker, Toast) scoped to a root `Locator`.
- **Page Objects** compose Component Objects (e.g., `this.header = new HeaderComponent(page.getByRole('banner'))`).
- **API Client / Service Objects** handle fast data setup, teardown, and backend verification.
- **Fixtures** wire pages, APIs, auth roles, and data factories together.

---

### Q8. Draw a production-grade Playwright project folder structure.
```text
playwright-framework/
├── playwright.config.ts
├── tsconfig.json
├── .env.example
├── package.json
├── src/
│   ├── fixtures/          # base.fixture.ts, auth.fixture.ts, api.fixture.ts
│   ├── pages/             # Page Objects (LoginPage.ts, CheckoutPage.ts)
│   ├── components/        # Reusable UI components (Table.ts, Modal.ts, Navbar.ts)
│   ├── api/               # Service Object Model clients (UsersApi.ts, OrdersApi.ts)
│   ├── data/              # Data factories, builders, static schemas
│   └── utils/             # Env config, logger, date/crypto helpers
├── tests/
│   ├── setup/             # auth.setup.ts, global.teardown.ts
│   ├── e2e/               # Feature specs (checkout.spec.ts, auth.spec.ts)
│   ├── api/               # Pure API contract/CRUD specs
│   └── visual/            # Visual regression specs
└── .auth/                 # Git-ignored generated storageState JSON files
```

---

### Q9. `globalSetup`/`globalTeardown` vs **Project Dependencies (Setup Projects)** — which is preferred?
**Short Interview Answer:**
**Project Dependencies (`dependencies` + `teardown`)** are strongly preferred over `globalSetup`.

| Feature | `globalSetup` | Setup Projects (`dependencies`) |
| :--- | :--- | :--- |
| Shows in HTML Report & Trace Viewer? | No | **Yes** |
| Uses Playwright fixtures (`page`, `request`, `baseURL`)? | No (manual launch) | **Yes** |
| Supports retries? | No | **Yes** |
| Paired teardown runs even on failures? | Manual | **Yes** (`teardown` option) |
| Selective dependency per browser/role? | Hard | **Yes** |

```ts
// playwright.config.ts
projects: [
  { name: 'setup', testMatch: /.*\.setup\.ts/, teardown: 'cleanup' },
  { name: 'cleanup', testMatch: /.*\.teardown\.ts/ },
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'], storageState: '.auth/user.json' },
    dependencies: ['setup'],
  },
],
```

---

## 3. Authentication & State Management

### Q10. How does `storageState` work?
**Short Interview Answer:**
`storageState` saves browser session data—**cookies**, **`localStorage`**, and optionally **`indexedDB`** (`indexedDB: true`)—into a JSON file. Loading that file into subsequent test contexts skips the UI login flow entirely, saving seconds on every single test.

```ts
// tests/setup/auth.setup.ts
import { test as setup, expect } from '@playwright/test';

const authFile = '.auth/user.json';

setup('authenticate as standard user', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill(process.env.USER_EMAIL!);
  await page.getByLabel('Password').fill(process.env.USER_PASSWORD!);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(/\/dashboard/);

  await page.context().storageState({ path: authFile, indexedDB: true });
});
```

> **Security Tip:** Always add `.auth/` to `.gitignore` so session tokens are never committed.

---

### Q11. How do you handle multiple user roles (Admin, Editor, Viewer) in parallel safely?
1. Save separate `storageState` files in setup: `.auth/admin.json`, `.auth/editor.json`, `.auth/viewer.json`.
2. Override per test file or describe block with `test.use({ storageState: '.auth/admin.json' })` — OR create isolated contexts in one test (`browser.newContext({ storageState: '.auth/admin.json' })`).
3. If the app invalidates old sessions on new login (or modifies user-level settings/cart), allocate **one unique user per parallel worker** using `testInfo.parallelIndex`!

```ts
test.describe('Admin Settings', () => {
  test.use({ storageState: '.auth/admin.json' });
  test('can delete user', async ({ page }) => { /* ... */ });
});
```

---

### Q12. What about `sessionStorage`, expiring JWTs, MFA, and CSRF tokens?
- **`sessionStorage`**: NOT included in `storageState`! Capture it via `page.evaluate(() => JSON.stringify(sessionStorage))` and restore it with `page.addInitScript()`.
- **Expiring JWTs**: Either generate short-lived tokens per worker in a fixture (checking expiry timestamp before reuse), or use a longer-lived test token in staging.
- **MFA/2FA**: Prefer dedicated staging bypass / test accounts or generate real TOTP codes with libraries like `otplib` from a secret key stored in CI secrets.
- **CSRF tokens**: Fetch CSRF cookie/header from the app's session endpoint before making mutating API requests.

---

### Q13. How do you authenticate via API instead of UI login?
```ts
setup('authenticate via API', async ({ request }) => {
  const res = await request.post('/api/auth/login', {
    data: { email: process.env.USER_EMAIL, password: process.env.USER_PASSWORD },
  });
  expect(res.ok()).toBeTruthy();
  await request.storageState({ path: '.auth/user.json' });
});
```
This is 5–10x faster and far less flaky than clicking through login forms. Keep **1 dedicated UI spec** (`login.spec.ts` with `storageState: { cookies: [], origins: [] }`) to test the actual login UI itself!

---

## 4. Parallelism, Sharding, Projects & Flake Control

### Q14. How does Playwright achieve parallelism?
- **Workers** are separate OS processes, each running its own browser instance.
- By default, **test files** run in parallel across workers, while tests *inside* a single file run sequentially.
- Setting **`fullyParallel: true`** distributes individual tests *within* files across workers too.
- On CI, tune `workers` based on CPU/RAM (e.g., 2–4 workers on standard runners) to avoid browser thrashing.

---

### Q15. What happens when a test fails in a worker?
When a test fails, Playwright **discards and restarts** that worker process so any corrupted browser state, leaked memory, or broken background task cannot poison subsequent tests. The next test gets a clean worker.

---

### Q16. Explain Sharding vs Workers and how to merge sharded reports.
- **Workers** scale **vertically** (parallel processes on **one** machine).
- **Shards** scale **horizontally** (splitting the test suite across **multiple** CI machines).

```bash
# Machine 1..4 run in parallel in CI matrix
npx playwright test --shard=1/4 --reporter=blob
npx playwright test --shard=2/4 --reporter=blob
npx playwright test --shard=3/4 --reporter=blob
npx playwright test --shard=4/4 --reporter=blob

# Final merge job downloads all blob-report artifacts into ./all-blob-reports
npx playwright merge-reports --reporter=html ./all-blob-reports
```

---

### Q17. How do retries and "flaky" classification work?
- If a test fails on attempt 0 and passes on retry 1, Playwright marks it **`flaky`** (not simply passed!).
- Use `failOnFlakyTests: true` in `playwright.config.ts` if your team wants strict zero-flake CI gates.
- Access current retry count via `testInfo.retry` (e.g., only enable heavy logging on retry).
- Remember: **retries are a safety net, not a fix.** Always triage and eliminate flaky tests.

---

### Q18. How do you handle test execution order?
**Golden rule:** Tests should be **independent** and able to run in any order.
When genuinely required (e.g., wizard flow or setup → feature → cleanup):
1. Project `dependencies` + `teardown` (suite level)
2. `test.step()` inside a single test (multi-step business journey)
3. `test.describe.configure({ mode: 'serial' })` (file/block level — aborts remaining tests if one fails)

---

### Q19. How do you configure browser emulation, locale, timezone, permissions, and geolocation via `projects`?
```ts
projects: [
  {
    name: 'mobile-safari-de',
    use: {
      ...devices['iPhone 14'],
      locale: 'de-DE',
      timezoneId: 'Europe/Berlin',
      colorScheme: 'dark',
      geolocation: { latitude: 52.52, longitude: 13.405 },
      permissions: ['geolocation'],
    },
  },
]
```

---

## 5. Network Interception, HAR, WebSockets, Clock & CDP

### Q20. Explain `page.route()` vs `context.route()` and the main interception operations.
- **`page.route()`** intercepts network requests for a **single tab**.
- **`context.route()`** intercepts requests for **all tabs/popups** in that context (and service-worker-bypassable flows where appropriate).
- **Precedence:** Multiple matching handlers run in **reverse registration order** (last registered runs first); use `route.fallback()` to pass control to the next handler.

```ts
// 1. Mock response (fulfill)
await page.route('**/api/users', (route) =>
  route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([{ id: 1, name: 'Mocked Alice' }]),
  })
);

// 2. Abort (block images / analytics / trackers for speed)
await page.route('**/*.{png,jpg,jpeg,svg}', (route) => route.abort());

// 3. Modify request headers or body (continue)
await page.route('**/api/**', (route) =>
  route.continue({
    headers: { ...route.request().headers(), 'x-feature-flag': 'new-ui' },
  })
);

// 4. Fetch real response, mutate JSON, return modified response
await page.route('**/api/profile', async (route) => {
  const response = await route.fetch();
  const json = await response.json();
  json.plan = 'enterprise';
  await route.fulfill({ response, json });
});
```

---

### Q21. What is HAR recording and replay (`routeFromHAR`)?
An HTTP Archive (`.har`) records all network requests and responses into a file so tests can replay deterministic backend responses offline or with minimal external dependencies.

```ts
// Record once:
await page.routeFromHAR('tests/hars/products.har', {
  url: '**/api/**',
  update: true,
});

// Replay in CI:
await page.routeFromHAR('tests/hars/products.har', {
  url: '**/api/**',
  update: false,
  notFound: 'abort', // Fail fast if an unexpected API call occurs
});
```

---

### Q22. How do you test or mock WebSockets in Playwright?
```ts
// Observe WebSocket traffic
page.on('websocket', (ws) => {
  console.log(`WS opened: ${ws.url()}`);
  ws.on('framesent', (event) => console.log('Sent:', event.payload));
  ws.on('framereceived', (event) => console.log('Received:', event.payload));
});

// Mock WebSocket server (Playwright 1.48+)
await page.routeWebSocket('wss://example.com/ws', (ws) => {
  ws.onMessage((message) => {
    if (message === 'ping') ws.send('pong');
  });
});
```

---

### Q23. How do you handle offline mode, service workers, and console/page errors?
```ts
// Simulate network loss
await context.setOffline(true);
await expect(page.getByText('You are offline')).toBeVisible();
await context.setOffline(false);

// Block service workers when they interfere with page.route()
// playwright.config.ts -> use: { serviceWorkers: 'block' }

// Listen for JS runtime errors and console errors
page.on('pageerror', (error) => console.error('Uncaught exception:', error));
page.on('console', (msg) => {
  if (msg.type() === 'error') console.error('Console error:', msg.text());
});
```

---

### Q24. Explain `page.evaluate()`, `locator.evaluate()`, `addInitScript()`, and `exposeFunction()`.
| Method | Runs Where? | Purpose |
| :--- | :--- | :--- |
| `page.evaluate(fn, arg)` | Browser page context | Run JS inside the page (read `localStorage`, DOM APIs, compute values) |
| `locator.evaluate(fn)` | Browser, receives DOM node | Inspect a specific element (`el => getComputedStyle(el)`) |
| `page.addInitScript(fn)` | Browser, **before** page scripts load | Seed `localStorage`, stub browser globals, override `Date`/feature flags |
| `page.exposeFunction(name, fn)` | Exposes Node.js fn to browser | Bridge browser events back into your test code |

```ts
await page.addInitScript(() => {
  window.localStorage.setItem('cookieConsent', 'accepted');
});

const title = await page.evaluate(() => document.title);
```

> **Trap:** Functions passed to `page.evaluate()` are serialized—they **cannot** capture outer Node.js variables via closure. Pass values explicitly as the second argument!

---

### Q25. What is the Playwright Clock API?
Allows deterministic testing of timers, countdowns, session timeouts, polling intervals, and date-dependent UIs **without waiting in real time**:

```ts
await page.clock.install({ time: new Date('2026-01-01T10:00:00Z') });
await page.goto('/session-timer');

await page.clock.fastForward('15:00'); // Jump ahead 15 minutes instantly
await expect(page.getByText('Session expired')).toBeVisible();
```
Other methods: `setFixedTime()`, `pauseAt()`, `runFor()`, `resume()`.

---

### Q26. What is a CDP session and when do you use it?
Chrome DevTools Protocol (`context.newCDPSession(page)`) gives low-level Chromium-only access for capabilities not exposed by standard Playwright APIs—like CPU/network throttling, heap snapshots, JS/CSS code coverage, and Lighthouse audits.

```ts
const cdp = await context.newCDPSession(page);
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', {
  offline: false,
  downloadThroughput: (500 * 1024) / 8, // 500 kbps
  uploadThroughput: (500 * 1024) / 8,
  latency: 200,
});
```
*(Caveat: CDP only works on **Chromium**—not Firefox or WebKit.)*

---

## 6. Visual, Accessibility, ARIA & Component Testing

### Q27. How does Visual Regression Testing (`toHaveScreenshot`) work?
```ts
await expect(page).toHaveScreenshot('dashboard.png', {
  fullPage: true,
  animations: 'disabled',
  maxDiffPixelRatio: 0.01,
  mask: [page.getByTestId('live-timestamp'), page.getByTestId('avatar')],
});
```
**Key interview points:**
- First run generates baseline snapshots (`--update-snapshots` updates them).
- **OS/Font mismatch trap:** Snapshots taken on macOS often fail against Linux CI due to font rendering/anti-aliasing. Always generate & verify baselines inside the **same Docker image** used in CI.
- Mask dynamic data (dates, avatars, ads, charts) and disable CSS animations.

---

### Q28. How do you perform Accessibility (a11y) testing in Playwright?
Integrate `@axe-core/playwright` to catch WCAG violations automatically:

```ts
import AxeBuilder from '@axe-core/playwright';

test('home page has no critical a11y violations', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .exclude('#third-party-widget')
    .analyze();
  expect(results.violations).toEqual([]);
});
```

---

### Q29. What are ARIA Snapshots (`toMatchAriaSnapshot`)?
ARIA snapshots compare the **semantic accessibility tree** (YAML format) instead of pixels—so they don't break on font rendering, theme colors, or minor CSS tweaks across OS/browsers!

```ts
await expect(page.getByRole('navigation')).toMatchAriaSnapshot(`
  - navigation:
    - link "Home"
    - link "Pricing"
    - button "Sign in"
`);
```
They also support regex matching (e.g., `- heading /Welcome, .+/`).

---

### Q30. What is Playwright Component Testing?
Playwright offers experimental Component Testing (`@playwright/experimental-ct-react`, Vue, Svelte) to mount and test individual UI components inside a real browser engine (unlike jsdom-based tools). Great for verifying real CSS layout, focus trapping, and browser events at component level.

---

### Q31. What about Mobile testing in Playwright vs Appium?
- Playwright provides **device emulation** (viewport, DPR, touch, userAgent, mobile Safari via WebKit) which covers ~90% of **responsive mobile web** bugs cheaply and fast.
- For **native iOS/Android apps**, real hardware gestures, or OS-level dialogs (push notifications, Face ID, camera), use **Appium** (or Maestro/XCUITest/Espresso). Playwright also has experimental real-Android Chrome support via ADB, not iOS real devices.

---

## 7. CI/CD, Docker, Reporting, Performance & Modern Playwright

### Q32. Design a production GitHub Actions pipeline for Playwright.
```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shard: [1/4, 2/4, 3/4, 4/4]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: lts/*
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --shard=${{ matrix.shard }} --reporter=blob
        env:
          CI: true
          BASE_URL: ${{ secrets.STAGING_URL }}
      - uses: actions/upload-artifact@v4
        if: ${{ !cancelled() }}
        with:
          name: blob-report-${{ strategy.job-index }}
          path: blob-report
          retention-days: 7
```
**Pro-tips to mention in interviews:**
- Use `--only-changed` on PRs to run specs affected by changed files.
- Upload HTML report + traces only when tests fail (`if: failure()` or `!cancelled()`).
- Use `forbidOnly: true` and `retries: 2` when `process.env.CI` is set.
- Pin the `@playwright/test` version strictly (avoid `^`) to keep browser binaries and Docker images synced.

---

### Q33. What are the key considerations when running Playwright in Docker?
- Use the official image matching your exact package version: `mcr.microsoft.com/playwright:v1.x.y-noble`.
- Pass `--ipc=host` (or `--shm-size=2g`) to avoid Chromium crashes caused by Docker's tiny default 64MB `/dev/shm`.
- Use `--init` to reap zombie browser processes.
- Run visual tests inside Docker so fonts/rendering match between local machines and CI.

---

### Q34. Explain Trace Viewer options and programmatic tracing.
- Config options: `'on'`, `'off'`, `'on-first-retry'`, `'on-all-retries'`, `'retain-on-failure'`, `'retain-on-first-failure'`.
- **Best practice for CI:** `'on-first-retry'` or `'retain-on-failure'` (zero bloat on passing tests, full diagnostics on failures).
- **Programmatic tracing** (e.g., library usage):
```ts
await context.tracing.start({ screenshots: true, snapshots: true, sources: true });
await page.goto('/checkout');
await context.tracing.stop({ path: 'trace.zip' });
```

---

### Q35. How do you build a Custom Reporter?
Implement the `Reporter` interface (`onBegin`, `onTestBegin`, `onStepBegin`, `onStepEnd`, `onTestEnd`, `onEnd`):

```ts
import type { Reporter, TestCase, TestResult, FullResult } from '@playwright/test/reporter';

class SummaryReporter implements Reporter {
  private failed = 0;

  onTestEnd(test: TestCase, result: TestResult) {
    if (result.status === 'failed' || result.status === 'timedOut') {
      this.failed++;
      console.log(`FAIL: ${test.title} (${result.duration}ms)`);
    }
  }

  onEnd(result: FullResult) {
    console.log(`Run finished: ${result.status}, total failed: ${this.failed}`);
  }
}
export default SummaryReporter;
```
Common third-party integrations: **Allure**, **ReportPortal**, **TestRail**, **Slack/Teams webhooks**.

---

### Q36. How do you manage multiple environments (DEV, QA, Staging, Prod)?
- Load `.env.<ENV>` dynamically in `playwright.config.ts` using `dotenv`.
- Run via `TEST_ENV=staging npx playwright test`.
- Never commit secrets; inject them via CI secret stores (GitHub Actions Secrets, Vault, AWS Secrets Manager).
- Fail fast if required env vars are missing using schema validation (e.g., `zod`).

---

### Q37. How do you optimize a slow Playwright suite (e.g., cut runtime from 40 min to 8 min)?
1. **Skip UI login** — use `storageState` + API auth in setup projects.
2. **Use APIs for setup/teardown** — create orders/users via `APIRequestContext` instead of clicking through 5 forms.
3. **Shift non-UI checks down the pyramid** — move validation permutations to API/unit tests.
4. **Shard across CI containers** (`--shard=1/4` + `merge-reports`).
5. **Turn on `fullyParallel: true`** and tune worker counts to actual CPU limits.
6. **Block unnecessary third-party scripts/analytics/fonts** via `page.route()` where safe.
7. **Eliminate hard waits (`waitForTimeout`) and `networkidle`**.
8. **Run Chromium on PRs, full cross-browser matrix nightly.**

---

### Q38. How do modern Playwright AI/self-healing workflows fit in? (Emerging Interview Topic)
Senior/lead interviews increasingly ask about AI in test automation:
- **Playwright MCP (Model Context Protocol):** Lets AI agents interact with live browser accessibility trees (semantic snapshots instead of fragile raw HTML/screenshots) to explore apps and generate clean Playwright tests.
- **Keep AI guardrails clear:** Generated tests still require human review for deterministic assertions, test isolation, zero hard waits, proper POM/fixture design, and no flaky selectors.
- **Prefer semantic resilience over runtime "self-healing":** `getByRole`, `getByLabel`, `data-testid`, and ARIA snapshots prevent breakage proactively instead of masking real UI bugs at runtime.

---

## 8. Last-Minute Cheat Sheet

| Topic | Key Takeaway |
| :--- | :--- |
| Fixtures | Lazy DI + auto teardown; `scope: 'test' \| 'worker'`, `auto: true`, `option: true` |
| Setup Projects | Preferred over `globalSetup` (reports, retries, fixtures, teardown support) |
| `storageState` | Saves cookies + `localStorage` (+ optional `indexedDB`), NOT `sessionStorage` |
| Parallel Scale | Workers = single machine; Shards = multiple CI machines (`blob` + `merge-reports`) |
| Network | `page.route()` (tab) / `context.route()` (all tabs); `fulfill`, `abort`, `continue`, `fetch` |
| Time Control | `page.clock.install()` + `fastForward()` instead of real sleeps |
| Visual Tests | Always run baselines in the **exact same Docker image** + mask dynamic data |
| A11y / Semantics | `@axe-core/playwright` + `toMatchAriaSnapshot()` |
| Docker Stability | `--ipc=host` (or larger `/dev/shm`), `--init`, exact version tag |
| Suite Speed | API setup + `storageState` + sharding + `fullyParallel` + no `waitForTimeout` |
