# Playwright Automation — Real-World Scenario Interview Questions & Answers

> Practical *"How would you handle X in a real project?"* questions asked in **technical rounds and live coding interviews**. Every scenario covers the **root cause, best-practice strategy, common mistake to avoid, and working TypeScript code**.

---

## Table of Contents

1. [Stability, Flakiness & DOM Challenges (Q1–Q4, Q11–Q12)](#1-stability-flakiness--dom-challenges)
2. [Files, Tables, Dates, Drag & Drop, Dropdowns (Q5–Q10)](#2-files-tables-dates-drag--drop-dropdowns)
3. [Tabs, Multi-User, Interactions, Auth & Browser Features (Q13–Q18)](#3-tabs-multi-user-interactions-auth--browser-features)
4. [Quality Checks, Canvas, Captcha, OTP & Payments (Q19–Q23)](#4-quality-checks-canvas-captcha-otp--payments)
5. [Data Isolation, RBAC, Responsive, i18n & Migration (Q24–Q31)](#5-data-isolation-rbac-responsive-i18n--migration)
6. [Live Coding Mini-Challenges (Q32)](#6-live-coding-mini-challenges)

---

## 1. Stability, Flakiness & DOM Challenges

### Q1. A test passes 100% locally but fails intermittently in CI. How do you debug and fix it?
**Structured Debugging Answer (Interviewers love a methodical workflow!):**
1. **Open the Trace Viewer** (`trace: 'on-first-retry'` or `'retain-on-failure'`) — inspect the exact action timeline, before/after DOM snapshots, network responses, and console errors.
2. **Check the top 7 root causes:**
   - **Resource contention / slower CPU in CI:** Action completes slightly slower; missing web-first wait or checking state before an API response returns.
   - **Shared test data / parallel collision:** Two parallel workers modifying the same user/record.
   - **Hidden race condition:** Using `isVisible()`, `allTextContents()`, or clicking a button before hydration/event listeners attach.
   - **Viewport / OS / Font differences:** Linux CI renders fonts/scrollbars differently than macOS/Windows (elements wrap or sit behind sticky headers).
   - **Timezone / Locale mismatch:** Date assertions passing in IST/EST but failing in UTC CI runner.
   - **Animations & transitions:** Modal or drawer still animating.
   - **Hardcoded waits / `networkidle`:** Brittle timing assumptions.
3. **Reproduce locally under CI conditions:**
   ```bash
   npx playwright test --repeat-each=10 --workers=4
   ```
   Or run inside the exact CI Docker image.
4. **Fix the root cause** (wait on UI/API state, isolate data, lock timezone/viewport) rather than increasing global timeouts or adding `waitForTimeout`.

---

### Q2. How do you handle "element detached from DOM" or stale elements in React/Angular SPAs?
**Strategy:**
- **Never store `ElementHandle` (`page.$`)** or cache `textContent()`/`count()` prematurely.
- **Always use `Locator`s** (`getByRole`, `getByTestId`, etc.), which re-query the live DOM on every retry until the action succeeds.
- If a list item is re-rendered *between* reading its index and clicking, locate by **unique business key** (`filter({ hasText: 'Order #1234' })`) rather than `.nth(i)`.

---

### Q3. An action fails with "element intercepts pointer events" (covered by sticky header, modal, toast, or cookie banner). How do you fix it?
**Common Mistake:** Slapping `{ force: true }` on `.click()`. That hides **real user bugs** where a user genuinely cannot click the button!

**Proper Fixes:**
1. **Cookie banner / onboarding modal:** Dismiss it explicitly (or seed consent via `addInitScript` / `storageState` / `page.addLocatorHandler`).
2. **`page.addLocatorHandler()`** *(modern Playwright!)* — automatically dismisses unpredictable popups whenever they appear:
   ```ts
   await page.addLocatorHandler(
     page.getByRole('dialog', { name: 'Cookie Preferences' }),
     async () => {
       await page.getByRole('button', { name: 'Accept all' }).click();
     }
   );
   ```
3. **Transient toast notification:** Wait for it to disappear (`await expect(toast).toBeHidden()`) or close it before clicking underneath.
4. **Sticky header:** Check if CSS `scroll-margin-top` is missing (real UX bug!) or scroll the element into view properly.
5. **Custom styled checkbox/radio hiding the real `<input>`:** Click the `<label>` via `getByLabel()` instead of the hidden `<input>`.

---

### Q4. How do you handle elements inside nested iframes AND Shadow DOM?
- **Nested iframes:** Chain `frameLocator()` calls:
  ```ts
  const btn = page
    .frameLocator('iframe[name="outer"]')
    .frameLocator('iframe[name="inner"]')
    .getByRole('button', { name: 'Pay Now' });
  await btn.click();
  ```
- **Open Shadow DOM inside an iframe:** Works automatically because `frameLocator` + standard locators pierce open shadow roots.
- **Cross-origin iframe:** Playwright supports cross-origin iframes transparently via `frameLocator()` (unlike Cypress).
- **Closed Shadow DOM:** Not directly pierceable; prefer testing via exposed public API/test ID or, if you control the test env, override `Element.prototype.attachShadow` in `addInitScript()` to force `mode: 'open'`.

---

## 2. Files, Tables, Dates, Drag & Drop, Dropdowns

### Q5. How do you handle all File Upload scenarios?
```ts
// 1. Standard <input type="file"> (even if visually hidden!)
await page.getByLabel('Upload resume').setInputFiles('fixtures/resume.pdf');

// 2. Multiple files
await page.locator('input[type="file"]').setInputFiles(['a.png', 'b.png']);

// 3. Remove selected files
await page.locator('input[type="file"]').setInputFiles([]);

// 4. Button triggers native OS dialog (no direct <input> locator)
const [fileChooser] = await Promise.all([
  page.waitForEvent('filechooser'),
  page.getByRole('button', { name: 'Attach file' }).click(),
]);
await fileChooser.setFiles('fixtures/report.csv');

// 5. In-memory file buffer (no disk file needed)
await page.locator('input[type="file"]').setInputFiles({
  name: 'sample.txt',
  mimeType: 'text/plain',
  buffer: Buffer.from('hello playwright'),
});
```

---

### Q6. How do you handle File Downloads and verify file contents (CSV, JSON, PDF, Excel)?
```ts
import fs from 'fs';
import path from 'path';

const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.getByRole('button', { name: 'Export CSV' }).click(),
]);

expect(download.suggestedFilename()).toBe('report.csv');

// Inside test('...', async ({ page }, testInfo) => { ... })
const savePath = path.join(testInfo.outputDir, download.suggestedFilename());
await download.saveAs(savePath);

// Verify CSV / text content
const content = fs.readFileSync(savePath, 'utf-8');
expect(content).toContain('Order ID,Amount,Status');
```
- For **PDFs:** parse with `pdf-parse` and assert text content.
- For **Excel (`.xlsx`):** parse with `exceljs` and verify sheets/headers/rows.
- For **Integrity:** verify file size > 0 or SHA-256 checksum.

---

### Q7. How do you work with Dynamic Web Tables & Pagination?
```ts
// 1. Find a row by unique business text and click its Action button
const row = page.getByRole('row').filter({ hasText: 'INV-2026-042' });
await row.getByRole('button', { name: 'Download' }).click();

// 2. Read specific cell by column index (or header index dynamically!)
const headers = await page.getByRole('columnheader').allTextContents();
const statusCol = headers.indexOf('Status');
await expect(row.getByRole('cell').nth(statusCol)).toHaveText('Paid');

// 3. Paginate until a target record is found (with safety cap to avoid infinite loop!)
async function findRowAcrossPages(page: Page, targetText: string, maxPages = 10) {
  for (let i = 0; i < maxPages; i++) {
    const target = page.getByRole('row').filter({ hasText: targetText });
    if (await target.count() > 0) return target;

    const nextBtn = page.getByRole('button', { name: 'Next' });
    if (await nextBtn.isDisabled()) break;
    await nextBtn.click();
    await expect(page.getByTestId('table-spinner')).toBeHidden();
  }
  throw new Error(`Row "${targetText}" not found within ${maxPages} pages`);
}
```
**For virtualized tables (only visible rows rendered in DOM):** Scroll the table container incrementally (`container.evaluate(el => el.scrollTop += 400)`) while collecting rows or waiting for the target text.

---

### Q8. How do you handle Date Pickers & Calendars reliably?
1. **If editable `<input type="date">`:** Use `fill('2026-12-25')` (ISO `YYYY-MM-DD` format!).
2. **Custom JS calendar widget:** Write a reusable helper method that compares the displayed month/year header with the target, clicks `Next`/`Prev` until it matches, then clicks the exact day button.
3. **Read-only text input backed by calendar:** Prefer interacting through the calendar widget (matches real user flow) rather than hacking the value via `evaluate()` which may skip React `onChange` events.
4. **Timezone consistency:** Always set `timezoneId: 'UTC'` (or target timezone) in `playwright.config.ts` and use `page.clock.install({ time })` when asserting relative dates like "Today" / "Yesterday".

---

### Q9. Drag and Drop doesn't work with `dragTo()`. How do you fix it?
Playwright's built-in `source.dragTo(target)` handles standard HTML5 drag-and-drop. Some custom JS libraries (React DnD, SortableJS, dnd-kit) rely on intermediate pointer/mouse move events and fail with `dragTo()`.

```ts
// 1. Try built-in first
await page.getByTestId('card-1').dragTo(page.getByTestId('done-column'));

// 2. Fallback: manual mouse steps (triggers intermediate dragover events!)
const src = await page.getByTestId('card-1').boundingBox();
const dst = await page.getByTestId('done-column').boundingBox();
if (!src || !dst) throw new Error('Elements not visible');

await page.mouse.move(src.x + src.width / 2, src.y + src.height / 2);
await page.mouse.down();
await page.mouse.move(dst.x + dst.width / 2, dst.y + dst.height / 2, { steps: 10 });
await page.mouse.up();
```

---

### Q10. How do you handle Autocomplete / Debounced Search dropdowns?
```ts
const search = page.getByRole('combobox', { name: 'City' });
const suggestionPromise = page.waitForResponse(
  (res) => res.url().includes('/api/cities') && res.url().includes('q=Bengaluru') && res.ok()
);

await search.fill('Bengaluru');
await suggestionPromise; // Ensures stale previous suggestions aren't clicked!

await page.getByRole('option', { name: 'Bengaluru, India' }).click();
```
**Why `waitForResponse` matters here:** Debounced inputs often wait 300ms before calling the API; without waiting for the *matching* query response, a fast test might click stale suggestions from an earlier query.

---

### Q11. How do you handle Dynamic IDs, obfuscated CSS classes, and A/B tests?
- **Dynamic IDs (`#btn-928374`):** Never rely on generated IDs or hashed Tailwind/CSS-module classes (`.css-1xk9p2`). Use `getByRole`, `getByLabel`, `getByText`, or push developers to add stable `data-testid` attributes.
- **A/B Testing / Feature Flags:** Force deterministic variants in tests via cookie, query param, localStorage (`addInitScript`), or header injection (`extraHTTPHeaders` / `page.route`), and test each variant explicitly in separate tests.

---

### Q12. How do you handle Spinners, Loaders, and Skeleton Screens?
```ts
// Trigger action that starts async loading
await page.getByRole('button', { name: 'Generate Report' }).click();

// Wait for the final meaningful state (preferred over waiting for spinner!)
await expect(page.getByRole('heading', { name: 'Q4 Summary' })).toBeVisible();

// If a spinner covers content and takes time, wait for it to disappear safely:
await expect(page.getByTestId('loading-spinner')).toBeHidden({ timeout: 20_000 });
```
> **Trap:** Don't assert `await expect(spinner).toBeVisible()` first—if the API responds in 30ms, the spinner may flash and vanish before Playwright sees it, causing a flaky failure!

---

## 3. Tabs, Multi-User, Interactions, Auth & Browser Features

### Q13. How do you handle an OAuth / SSO popup that closes itself and updates the parent tab?
```ts
const [popup] = await Promise.all([
  page.waitForEvent('popup'),
  page.getByRole('button', { name: 'Continue with Google' }).click(),
]);

await popup.waitForLoadState();
await popup.getByLabel('Email').fill('test@example.com');
await popup.getByRole('button', { name: 'Next' }).click();
// Popup closes automatically after OAuth callback

// Now verify parent page received the session
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
```

---

### Q14. How do you test real-time collaboration between TWO users (e.g., Chat, Admin Approval)?
Spin up **two isolated `BrowserContext`s** inside a single test—completely separate cookies, storage, and WebSockets:

```ts
test('agent sees customer message in real time', async ({ browser }) => {
  const customerCtx = await browser.newContext({ storageState: '.auth/customer.json' });
  const agentCtx = await browser.newContext({ storageState: '.auth/agent.json' });

  const customerPage = await customerCtx.newPage();
  const agentPage = await agentCtx.newPage();

  await customerPage.goto('/support');
  await agentPage.goto('/agent/inbox');

  await customerPage.getByPlaceholder('Type a message...').fill('Need refund help');
  await customerPage.getByRole('button', { name: 'Send' }).click();

  await expect(agentPage.getByText('Need refund help')).toBeVisible();

  await customerCtx.close();
  await agentCtx.close();
});
```

---

### Q15. How do you test hover menus, tooltips, right-click context menus, and keyboard shortcuts?
```ts
// Hover menu / tooltip
await page.getByRole('button', { name: 'Products' }).hover();
await expect(page.getByRole('tooltip')).toHaveText('Browse catalog');

// Right-click context menu
await page.getByText('draft.doc').click({ button: 'right' });
await page.getByRole('menuitem', { name: 'Delete' }).click();

// Keyboard shortcut (cross-platform modifier!)
const modifier = process.platform === 'darwin' ? 'Meta' : 'Control';
await page.keyboard.press(`${modifier}+k`);
await expect(page.getByPlaceholder('Quick search...')).toBeFocused();
```

---

### Q16. How do you handle Clipboard, Geolocation, Notifications, and Camera/Mic permissions?
```ts
// Grant permissions in context or config
await context.grantPermissions(['clipboard-read', 'clipboard-write', 'geolocation']);
await context.setGeolocation({ latitude: 37.7749, longitude: -122.4194 });

// Verify copy button wrote expected value to clipboard
await page.getByRole('button', { name: 'Copy invite link' }).click();
const copied = await page.evaluate(() => navigator.clipboard.readText());
expect(copied).toContain('https://example.com/invite/');
```
For camera/mic in Chromium, launch with args: `--use-fake-ui-for-media-stream`, `--use-fake-device-for-media-stream`.

---

### Q17. How do you handle HTTP Basic Auth, Self-Signed SSL Certificates, and Client Certs?
```ts
// playwright.config.ts -> use:
use: {
  httpCredentials: { username: 'staging', password: process.env.STAGING_PASS! },
  ignoreHTTPSErrors: true, // Staging self-signed certs
  clientCertificates: [
    { origin: 'https://mtls.internal', certPath: './certs/client.pem', keyPath: './certs/client.key' },
  ],
}
```

---

### Q18. How do you verify browser-native HTML5 form validation messages (`required`, `type="email"`)?
Native validation tooltips aren't in the DOM—read `validationMessage` via `evaluate()`:

```ts
await page.getByRole('button', { name: 'Submit' }).click();
const msg = await page.getByLabel('Email').evaluate(
  (el: HTMLInputElement) => el.validationMessage
);
expect(msg).not.toBe('');
```

---

## 4. Quality Checks, Canvas, Captcha, OTP & Payments

### Q19. How do you check for broken images, broken links, and unexpected console/network errors?
```ts
// Broken images check
const brokenImages = await page.locator('img').evaluateAll((imgs) =>
  imgs
    .filter((img: HTMLImageElement) => !img.complete || img.naturalWidth === 0)
    .map((img: HTMLImageElement) => img.src)
);
expect(brokenImages).toEqual([]);

// Broken links check using APIRequestContext (much faster than navigating to every link!)
const hrefs = await page.locator('a[href^="http"]').evaluateAll((els) =>
  [...new Set(els.map((el) => (el as HTMLAnchorElement).href))]
);
for (const url of hrefs) {
  const res = await request.get(url);
  expect.soft(res.status(), `Broken link: ${url}`).toBeLessThan(400);
}
```
Attach a `page.on('response')` listener in an `{ auto: true }` fixture to flag unexpected HTTP `5xx` responses across the whole suite!

---

### Q20. How do you test Canvas / Charts / SVG / Maps?
- **SVG:** Avoid XPath; use CSS/ARIA selectors (`page.locator('svg[aria-label="Sales chart"] path')`). Note: standard CSS needs proper roles/labels added for accessibility.
- **Canvas:** Individual shapes aren't in the DOM. Combine:
  1. **Data/API verification:** Assert the underlying API response returns expected chart numbers.
  2. **Visual regression:** `await expect(page.locator('canvas')).toHaveScreenshot('chart.png')`.
  3. **Targeted interaction:** Click relative bounding box coordinates when testing canvas drawing/pan/zoom.

---

### Q21. How do you handle CAPTCHA / Bot Protection (reCAPTCHA, Turnstile) in automated testing?
**Key Interview Answer:** You should **never** try to bypass or solve real production CAPTCHAs in test scripts—doing so defeats security and produces unreliable tests.

**Industry-standard strategies for non-production environments:**
1. **Official test keys** (e.g., Google reCAPTCHA test keys / Cloudflare Turnstile test keys) configured in QA/staging that always pass.
2. **Environment-level feature flag or backend bypass** gated strictly to non-prod (e.g., disabled when `NODE_ENV=test` or accepting a signed test header validated server-side).
3. **Mock verification API** in isolated E2E tests via `page.route()`.
4. Keep **1 manual/exploratory smoke check** on staging/prod for the real CAPTCHA integration.

---

### Q22. How do you automate OTP / MFA / Email verification flows?
- **Email verification links / email OTP:** Use a test inbox API (Mailhog/Mailpit locally, Mailosaur/Mailtrap in CI) to poll for the latest email addressed to a unique test alias (`user+<timestamp>@domain.com`), extract the link/code with regex, and continue the test.
- **TOTP (Google Authenticator / 2FA):** Generate valid 6-digit codes dynamically from the test user's TOTP seed secret using `otplib`:
  ```ts
  import { authenticator } from 'otplib';
  const otp = authenticator.generate(process.env.TEST_USER_TOTP_SECRET!);
  await page.getByLabel('6-digit code').fill(otp);
  ```
- **SMS OTP:** Never automate personal phones; use provider test numbers (e.g., Twilio test credentials) or staging bypass endpoints.

---

### Q23. How do you test Payment Gateways (Stripe, 3DS, Webhooks)?
- Use **provider sandbox mode & official test card numbers** (e.g., Stripe `4242...` for success, decline cards for failure, 3DS cards for authentication modal).
- Interact with Stripe Elements using **`page.frameLocator()`** (each card field may be inside its own iframe!).
- Verify **async webhook fulfillment** by polling your backend API with `expect.poll()` until order status transitions from `PENDING` → `PAID`.
- Never test real credit cards or hit live payment APIs.

---

## 5. Data Isolation, RBAC, Responsive, i18n & Migration

### Q24. How do you keep Test Data isolated and clean during parallel runs?
1. **Create unique data per test** using timestamps or UUIDs (`crypto.randomUUID()`).
2. **Prefer API setup + API teardown** (e.g., custom fixture creates entity before `use()` and deletes it after `use()`—runs even when test fails!).
3. **Worker-scoped users** via `testInfo.parallelIndex` so parallel workers never step on each other's profiles/settings.
4. **Never rely on pre-existing mutable seed data** (e.g., "use the first order in the table").
5. **Ephemeral environments / DB snapshots** for large suites when feasible.

---

### Q25. How do you test Role-Based Access Control (RBAC) properly?
**Trap:** Only checking that the "Delete" button is hidden in the UI is **not** enough!
- **UI check:** Verify unauthorized roles cannot see or trigger restricted controls.
- **API check:** Send the restricted `DELETE /api/users/1` directly using the Viewer's token and assert **`403 Forbidden`**.

---

### Q26. How do you test Responsive Layouts & Horizontal Overflow?
Run key specs across viewport projects (`Desktop Chrome`, `iPad Mini`, `iPhone 14`) and assert no accidental horizontal scroll:

```ts
const hasHorizontalOverflow = await page.evaluate(
  () => document.documentElement.scrollWidth > document.documentElement.clientWidth
);
expect(hasHorizontalOverflow).toBe(false);
```

---

### Q27. How do you test Localization (i18n) & RTL languages?
- Create projects with different `locale` values (`en-US`, `fr-FR`, `ar-SA`).
- **Avoid hardcoding UI strings** inside locators when testing multiple languages; use `data-testid` or key-based translation lookup JSONs.
- For **RTL (`ar`, `he`)**: assert `await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')` and run visual/layout checks to catch clipped text or mirrored icons.

---

### Q28. What do you do when a page causes high memory usage or browser crashes?
- Check Trace/CDP metrics for leaked listeners, huge DOMs (>5,000 nodes), or unclosed contexts.
- Always close manually created `browser.newContext()` and `request.newContext()`.
- Lower worker count on memory-constrained CI runners.
- Split giant single-test mega-journeys into focused, smaller tests.

---

### Q29. How would you migrate a legacy Selenium / Cypress suite to Playwright?
**Phased strategy (classic Lead/Senior question!):**
1. **Audit & prune:** Don't blindly port dead, redundant, or flaky tests (often 30–40% can be removed or pushed to API/unit tests).
2. **Build the foundation first:** Config, POM/component standards, fixtures, API client, `storageState` auth, CI sharding, ESLint rules.
3. **Pilot 1–2 high-value flows** (login, checkout) and benchmark runtime, flake rate, and developer feedback.
4. **Strangler pattern migration:** Freeze new tests in the old tool (all new features go in Playwright). Migrate legacy critical paths sprint by sprint while running both suites in CI.
5. **Decommission & measure ROI:** Track execution time reduction, flake rate drop, CI cost savings, and time-to-debug.

---

### Q30. Staging intermittently returns HTTP 502 / 503 / 429. How do you handle it?
- **Don't silently swallow server errors in product tests**—intermittent 502s are real stability issues that engineering needs to know about!
- Use Playwright's `retries` for transient CI infra hiccups so tests get flagged as **`flaky`** (visible signal) instead of silently green.
- Log the exact request URL, status code, and correlation/trace ID (`x-request-id`) in failure attachments so backend engineers can trace logs instantly.
- For rate-limiting (`429`), use dedicated allowlisted test accounts/keys in staging or mock load-heavy endpoints rather than spamming shared staging APIs.

---

### Q31. How do you verify a complete UI → API → Reload Persistence flow?
```ts
test('creating a task sends correct payload and persists across reload', async ({ page }) => {
  await page.goto('/tasks');

  const [request, response] = await Promise.all([
    page.waitForRequest((req) => req.url().endsWith('/api/tasks') && req.method() === 'POST'),
    page.waitForResponse((res) => res.url().endsWith('/api/tasks') && res.status() === 201),
    (async () => {
      await page.getByPlaceholder('New task').fill('Prepare Playwright interview');
      await page.getByRole('button', { name: 'Add' }).click();
    })(),
  ]);

  // 1. Assert outgoing API payload
  expect(request.postDataJSON()).toMatchObject({ title: 'Prepare Playwright interview' });

  // 2. Assert API response
  const created = await response.json();
  expect(created.id).toBeTruthy();

  // 3. Reload browser and confirm backend persistence
  await page.reload();
  await expect(page.getByText('Prepare Playwright interview')).toBeVisible();
});
```

---

## 6. Live Coding Mini-Challenges

### Q32. Four classic live-coding tasks asked in Playwright interviews:

#### A. Verify a table column is sorted ascending
```ts
const rawPrices = await page.locator('tbody tr td:nth-child(3)').allTextContents();
const prices = rawPrices.map((p) => Number(p.replace(/[^0-9.]/g, '')));
const sorted = [...prices].sort((a, b) => a - b);
expect(prices).toEqual(sorted);
```

#### B. Ensure double-clicking a "Submit" button sends ONLY ONE POST request
```ts
let postCount = 0;
page.on('request', (req) => {
  if (req.url().endsWith('/api/orders') && req.method() === 'POST') postCount++;
});
await page.getByRole('button', { name: 'Pay Now' }).dblclick();
await expect(page.getByText('Order Confirmed')).toBeVisible();
expect(postCount).toBe(1);
```

#### C. Find duplicate links on a page
```ts
const hrefs = await page.locator('a[href]').evaluateAll((els) =>
  els.map((e) => (e as HTMLAnchorElement).getAttribute('href')!)
);
const duplicates = hrefs.filter((href, idx) => hrefs.indexOf(href) !== idx);
expect([...new Set(duplicates)]).toEqual([]);
```

#### D. Poll an async job until status becomes `COMPLETED`
```ts
await expect.poll(
  async () => {
    const res = await request.get(`/api/exports/${jobId}`);
    expect(res.ok()).toBeTruthy();
    return (await res.json()).status;
  },
  { timeout: 30_000, intervals: [1000, 2000, 3000] }
).toBe('COMPLETED');
```
