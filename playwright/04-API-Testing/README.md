# Playwright Automation — API Testing & Hybrid UI+API Interview Questions & Answers

> Complete interview guide for **Playwright API Testing (`APIRequestContext`)**, contract validation, auth flows, GraphQL/XML, mocking/interception, **hybrid UI + API patterns**, and **Service Object Model architecture**.

---

## Table of Contents

1. [Foundations & Setup (Q1–Q4)](#1-foundations--setup)
2. [HTTP Methods, Requests & Responses (Q5–Q9)](#2-http-methods-requests--responses)
3. [Authentication & Security Testing (Q10–Q13)](#3-authentication--security-testing)
4. [Validation & Advanced API Test Scenarios (Q14–Q23)](#4-validation--advanced-api-test-scenarios)
5. [Hybrid UI + API Testing & Network Mocking (Q24–Q33)](#5-hybrid-ui--api-testing--network-mocking)
6. [Framework Architecture, Data-Driven & Debugging (Q34–Q36)](#6-framework-architecture-data-driven--debugging)
7. [Last-Minute Cheat Sheet](#7-last-minute-cheat-sheet)

---

## 1. Foundations & Setup

### Q1. Can Playwright perform API testing? How does `APIRequestContext` work?
**Short Interview Answer:**
Yes! Playwright includes a built-in HTTP client called **`APIRequestContext`** (`request` fixture) that sends REST/GraphQL/HTTP requests directly from Node.js without launching a browser. It shares Playwright's test runner, assertions, fixtures, parallelism, HTML report, and **Trace Viewer**—making it ideal for both standalone API tests and hybrid UI + API automation.

---

### Q2. Compare Playwright API Testing vs Postman/Newman vs RestAssured vs Supertest.
| Feature | Playwright (`APIRequestContext`) | Postman / Newman | RestAssured | Supertest |
| :--- | :--- | :--- | :--- | :--- |
| **Language** | TS/JS, Python, Java, .NET | JS (Postman sandbox) | Java | JS/TS (Node) |
| **Primary Strength** | Unified UI + API in one framework | Manual exploration & collaboration | Rich Java enterprise API suites | Testing in-process Express/Node apps |
| **Built-in Parallelism** | Yes (workers + sharding) | Limited (needs extra setup) | Via TestNG/JUnit | Via Jest/Vitest |
| **Cookie/State Sharing with UI** | **Native (`storageState`, `page.request`)** | No | No | No |
| **Trace/Reporting** | Built-in HTML + Trace Viewer | Newman HTML/CLI | Allure/Extent | Jest/Vitest |
| **Best Fit** | Full-stack E2E + API + Hybrid | Quick ad-hoc manual testing | Java-only backend QA teams | Node backend unit/integration tests |

---

### Q3. Difference between `request` fixture, `playwright.request.newContext()`, and `page.request`? *(Classic Interview Question!)*
| API Context | Cookie / Storage Scope | Browser Needed? | Auto Disposed? | Best Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **`request` fixture** | **Isolated** per test (does NOT share with `page`!) | No | Yes | Pure API tests or independent API setup/teardown |
| **`page.request` / `context.request`** | **Shares cookies** with that browser `BrowserContext` | Yes (uses browser context) | Yes (with context) | Calling APIs using the logged-in browser session |
| **`playwright.request.newContext()`** | Custom isolated context with your own `baseURL` / headers / `storageState` | No | **No** (must call `dispose()`) | Microservices on different hosts, custom role contexts, worker fixtures |

---

### Q4. How do you configure API testing in `playwright.config.ts`?
```ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/api',
  use: {
    baseURL: process.env.API_BASE_URL ?? 'https://api.example.com',
    extraHTTPHeaders: {
      Accept: 'application/json',
      'x-client': 'playwright-tests',
      // Authorization: `Bearer ${process.env.API_TOKEN}`,
    },
    ignoreHTTPSErrors: true, // Only for non-prod self-signed certs
    // proxy: { server: 'http://proxy.internal:8080' },
  },
});
```
You can also define a dedicated `api` project in `playwright.config.ts` alongside browser projects so `npx playwright test --project=api` runs pure API specs with zero browser launch!

---

## 2. HTTP Methods, Requests & Responses

### Q5. Show complete CRUD operations in Playwright (`POST`, `GET`, `PUT`, `PATCH`, `DELETE`, `HEAD`).
```ts
import { test, expect } from '@playwright/test';

test('CRUD lifecycle for a user', async ({ request }) => {
  // CREATE (POST)
  const createRes = await request.post('/users', {
    data: { name: 'Alice', role: 'engineer' },
  });
  expect(createRes.status()).toBe(201);
  const created = await createRes.json();
  expect(created).toMatchObject({ name: 'Alice', role: 'engineer' });
  const userId = created.id;

  // READ (GET)
  const getRes = await request.get(`/users/${userId}`);
  expect(getRes).toBeOK();
  expect(await getRes.json()).toHaveProperty('id', userId);

  // FULL UPDATE (PUT)
  const putRes = await request.put(`/users/${userId}`, {
    data: { name: 'Alice Smith', role: 'senior-engineer' },
  });
  expect(putRes.status()).toBe(200);

  // PARTIAL UPDATE (PATCH)
  const patchRes = await request.patch(`/users/${userId}`, {
    data: { role: 'lead' },
  });
  expect(patchRes.status()).toBe(200);
  expect((await patchRes.json()).role).toBe('lead');

  // HEAD (check existence / headers without body)
  const headRes = await request.head(`/users/${userId}`);
  expect(headRes.ok()).toBeTruthy();

  // DELETE
  const delRes = await request.delete(`/users/${userId}`);
  expect([200, 204]).toContain(delRes.status());

  // VERIFY DELETED
  const verifyRes = await request.get(`/users/${userId}`);
  expect(verifyRes.status()).toBe(404);
});
```

---

### Q6. How do you send query params, headers, form-urlencoded data, and multipart file uploads?
```ts
// Query params & per-request headers
const searchRes = await request.get('/products', {
  params: { category: 'laptops', page: 2, limit: 20 },
  headers: { 'x-correlation-id': crypto.randomUUID() },
});

// application/x-www-form-urlencoded
await request.post('/oauth/token', {
  form: {
    grant_type: 'client_credentials',
    client_id: process.env.CLIENT_ID!,
    client_secret: process.env.CLIENT_SECRET!,
  },
});

// multipart/form-data (file upload)
import fs from 'fs';
await request.post('/files/upload', {
  multipart: {
    description: 'Invoice PDF',
    file: {
      name: 'invoice.pdf',
      mimeType: 'application/pdf',
      buffer: fs.readFileSync('fixtures/invoice.pdf'),
    },
  },
});
```

---

### Q7. What methods exist on `APIResponse`?
| Method | Description |
| :--- | :--- |
| `response.status()` | Numeric HTTP status code (`200`, `201`, `404`, `500`) |
| `response.statusText()` | Text status (`"OK"`, `"Created"`, `"Not Found"`) |
| `response.ok()` | `true` for status `200–299` |
| `response.url()` | Final request URL (after redirects) |
| `response.headers()` | Object map of response headers (lowercased keys) |
| `response.headersArray()` | Array of `{ name, value }` preserving duplicate headers (e.g., multiple `Set-Cookie`) |
| `await response.json()` | Parses body as JSON |
| `await response.text()` | Returns body as UTF-8 string |
| `await response.body()` | Returns raw `Buffer` (for binary files/images/PDFs) |
| `await response.dispose()` | Frees response body memory |

---

### Q8. `expect(response).toBeOK()` vs `expect(response.status()).toBe(201)`?
- `await expect(response).toBeOK()` passes for **any 2xx** status (`200–299`) and prints helpful request/response details on failure.
- Prefer **exact status code assertions** (`201 Created`, `204 No Content`, `200 OK`) when verifying REST API contracts, because returning `200` instead of `201` on resource creation may violate your API spec.

---

### Q9. Why must you call `await apiContext.dispose()` on manually created contexts?
Contexts created via `playwright.request.newContext()` are **not** managed by Playwright's test teardown. Failing to call `await apiContext.dispose()` leaks underlying sockets/memory and prevents trace/HAR flushing (always place `dispose()` inside `afterAll` or after `await use(apiContext)` in a fixture).

---

## 3. Authentication & Security Testing

### Q10. How do you handle Bearer / JWT token authentication cleanly?
Fetch the token once in a **worker-scoped fixture** (or setup project), attach it to a dedicated `APIRequestContext`, and handle expiry checks:

```ts
export const test = base.extend<{}, { authApi: APIRequestContext }>({
  authApi: [async ({ playwright }, use) => {
    const loginCtx = await playwright.request.newContext({ baseURL: process.env.API_BASE_URL });
    const res = await loginCtx.post('/auth/login', {
      data: { email: process.env.API_USER, password: process.env.API_PASS },
    });
    expect(res.ok()).toBeTruthy();
    const { accessToken } = await res.json();
    await loginCtx.dispose();

    const api = await playwright.request.newContext({
      baseURL: process.env.API_BASE_URL,
      extraHTTPHeaders: { Authorization: `Bearer ${accessToken}` },
    });
    await use(api);
    await api.dispose();
  }, { scope: 'worker' }],
});
```

---

### Q11. How do you test Basic Auth, API Keys, OAuth 2.0, and Cookie-based auth?
- **Basic Auth:** `headers: { Authorization: 'Basic ' + Buffer.from(`${user}:${pass}`).toString('base64') }` (or `httpCredentials` option).
- **API Key:** `extraHTTPHeaders: { 'x-api-key': process.env.API_KEY! }`.
- **OAuth 2.0 Client Credentials:** `POST /oauth/token` using `form: { grant_type: 'client_credentials', client_id, client_secret }`, extract `access_token`.
- **Cookie/Session Auth:** `POST /login` using `request`; Playwright automatically stores `Set-Cookie` inside that `APIRequestContext` and sends it on subsequent requests. Save/reuse with `await request.storageState({ path: '.auth/api.json' })`.

---

### Q12. What negative authentication & authorization (RBAC / IDOR) tests should you write?
- **Missing token** → `401 Unauthorized`
- **Malformed / tampered / expired JWT** → `401 Unauthorized`
- **Wrong role** (Viewer calling Admin `DELETE /users/:id`) → `403 Forbidden`
- **IDOR (Insecure Direct Object Reference):** User A attempts `GET /orders/<User-B-order-id>` → `403` or `404` (never leaks User B's data!)
- **Sensitive fields check:** Ensure responses never expose `passwordHash`, `ssn`, internal stack traces, or secret tokens.

---

### Q13. How should API credentials/secrets be managed?
Never hardcode tokens or passwords in source files or `playwright.config.ts`. Use `.env` locally (git-ignored) and CI secrets (GitHub Actions Secrets, Vault, AWS Secrets Manager). Mask or avoid logging `Authorization` headers in custom loggers.

---

## 4. Validation & Advanced API Test Scenarios

### Q14. How do you perform JSON Schema / Contract Validation in Playwright (Zod or Ajv)?
Using **Zod** (gives runtime validation + TypeScript types):

```ts
import { z } from 'zod';

const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: z.enum(['admin', 'editor', 'viewer']),
  createdAt: z.string().datetime(),
});

test('GET /users/:id matches contract schema', async ({ request }) => {
  const res = await request.get('/users/550e8400-e29b-41d4-a716-446655440000');
  expect(res.status()).toBe(200);
  const body = await res.json();

  const parsed = UserSchema.safeParse(body);
  expect(parsed.success, JSON.stringify(parsed.error?.issues, null, 2)).toBe(true);
});
```
*(Alternative: **Ajv** when validating OpenAPI / JSON Schema `.json` files directly.)*

---

### Q15. How do you validate response headers, cookies, and CORS?
```ts
const headers = res.headers();
expect(headers['content-type']).toContain('application/json');
expect(headers['cache-control']).toContain('no-store');
expect(headers['access-control-allow-origin']).toBe('https://app.example.com');

// Multiple Set-Cookie headers
const cookies = res.headersArray().filter((h) => h.name.toLowerCase() === 'set-cookie');
expect(cookies.some((c) => c.value.includes('HttpOnly') && c.value.includes('Secure'))).toBe(true);
```

---

### Q16. How do you measure API response time in Playwright?
```ts
const start = Date.now();
const res = await request.get('/health');
const durationMs = Date.now() - start;

expect(res.status()).toBe(200);
expect(durationMs).toBeLessThan(1000);
```
> **Interview Caveat:** Playwright is a **functional** testing tool, not a load-testing tool. Use loose smoke thresholds in E2E/API checks, and use **k6 / Artillery / JMeter** for real latency percentiles (p95/p99), stress, and throughput testing.

---

### Q17. How do you test Pagination, Filtering, and Sorting?
```ts
const res = await request.get('/products', {
  params: { category: 'books', sort: 'price_asc', page: 1, limit: 10 },
});
const body = await res.json();

expect(body.items.length).toBeLessThanOrEqual(10);
expect(body.items.every((p: any) => p.category === 'books')).toBe(true);

const prices = body.items.map((p: any) => p.price);
expect(prices).toEqual([...prices].sort((a: number, b: number) => a - b));
```
Also verify edge cases: `page=999` returns empty array, `limit=0` or negative returns `400`, total count metadata matches.

---

### Q18. What negative API test cases do interviewers expect you to mention?
- **Missing required fields** / empty payload → `400` / `422`
- **Invalid data types** (string for number, bad email, invalid UUID) → `400` / `422`
- **Boundary values** (max length + 1, negative qty, 0, Unicode/emoji, huge payload)
- **Non-existent resource ID** → `404 Not Found`
- **Duplicate unique record** (e.g., email already exists) → `409 Conflict`
- **Unsupported HTTP method** (`DELETE` on read-only endpoint) → `405 Method Not Allowed`
- **Wrong `Content-Type`** (`text/plain` instead of `application/json`) → `415 Unsupported Media Type`
- **Error format validation:** verify structured `{ code, message, details }` with no stack traces leaked.

---

### Q19. How do you test Idempotency, Concurrency, and Rate Limiting?
```ts
// Idempotency: repeat POST with same Idempotency-Key -> same result, no duplicate!
const key = crypto.randomUUID();
const r1 = await request.post('/payments', { headers: { 'Idempotency-Key': key }, data: { amount: 100 } });
const r2 = await request.post('/payments', { headers: { 'Idempotency-Key': key }, data: { amount: 100 } });
expect((await r1.json()).id).toBe((await r2.json()).id);

// Concurrency / double-spend / race condition check
const responses = await Promise.all(
  Array.from({ length: 5 }, () => request.post('/coupons/redeem', { data: { code: 'ONCE50' } }))
);
const successes = responses.filter((r) => r.status() === 200);
expect(successes).toHaveLength(1); // Only 1 should succeed!
```
**Rate limiting:** Send burst requests beyond limit and verify `429 Too Many Requests` + `Retry-After` header.

---

### Q20. How do you test File Download APIs?
```ts
const res = await request.get('/reports/latest.pdf');
expect(res.status()).toBe(200);
expect(res.headers()['content-type']).toContain('application/pdf');
expect(res.headers()['content-disposition']).toContain('attachment');

const buffer = await res.body();
expect(buffer.length).toBeGreaterThan(0);
// PDF magic bytes start with "%PDF"
expect(buffer.subarray(0, 4).toString()).toBe('%PDF');
```

---

### Q21. How do you test GraphQL APIs? *(Common Trap: HTTP 200 with errors!)*
```ts
const res = await request.post('/graphql', {
  data: {
    query: `
      query GetUser($id: ID!) {
        user(id: $id) { id name email }
      }
    `,
    variables: { id: '123' },
  },
});
expect(res.status()).toBe(200);
const json = await res.json();

// CRITICAL: GraphQL returns HTTP 200 even when the query fails!
expect(json.errors).toBeUndefined();
expect(json.data.user.name).toBe('Alice');
```

---

### Q22. How do you test SOAP / XML APIs?
```ts
const res = await request.post('/soap', {
  headers: { 'Content-Type': 'text/xml; charset=utf-8', SOAPAction: 'GetPrice' },
  data: `<soap:Envelope>...</soap:Envelope>`,
});
expect(res.status()).toBe(200);
const xml = await res.text();
// Parse reliably with fast-xml-parser (preferred over brittle regex!)
expect(xml).toContain('<Price>99.99</Price>');
```

---

### Q23. How do you test Async APIs (202 Accepted + Polling)?
```ts
const startRes = await request.post('/reports/generate', { data: { year: 2026 } });
expect(startRes.status()).toBe(202);
const { jobId } = await startRes.json();

await expect.poll(
  async () => {
    const statusRes = await request.get(`/reports/${jobId}`);
    return (await statusRes.json()).status;
  },
  { timeout: 30_000, intervals: [500, 1000, 2000] }
).toBe('COMPLETED');
```

---

## 5. Hybrid UI + API Testing & Network Mocking

### Q24. Why is Hybrid UI + API testing a huge interview advantage?
Instead of slow, brittle UI-only flows (logging in via UI, creating 5 prerequisites via UI forms, deleting via UI), **hybrid tests use the API for everything that isn't the system under test**—cutting execution time by 50–80% and eliminating unrelated flakiness.

---

### Q25. Pattern 1: API Setup → UI Verification → API Teardown
```ts
test('user can cancel an order', async ({ page, request }) => {
  // 1. Setup via API (fast!)
  const orderRes = await request.post('/api/orders', { data: { item: 'Laptop', qty: 1 } });
  const order = await orderRes.json();

  try {
    // 2. Test ONLY the UI behavior under test
    await page.goto(`/orders/${order.id}`);
    await page.getByRole('button', { name: 'Cancel order' }).click();
    await expect(page.getByText('Cancelled')).toBeVisible();
  } finally {
    // 3. Cleanup via API (runs even if UI assertion fails)
    await request.delete(`/api/orders/${order.id}`);
  }
});
```

---

### Q26. Pattern 2: Login via API → Inject State into Browser
```ts
// Inside auth.setup.ts or a fixture
const res = await request.post('/api/auth/login', {
  data: { email: process.env.USER_EMAIL, password: process.env.USER_PASSWORD },
});
expect(res.ok()).toBeTruthy();
// Saves authenticated cookies directly to .auth/user.json!
await request.storageState({ path: '.auth/user.json' });
```
*(If the app stores a JWT in `localStorage` instead of a cookie, either pass it via `storageState` JSON or inject it using `page.addInitScript()`.)*

---

### Q27. Pattern 3: UI Action → Assert Outgoing API Request & Response (`Promise.all`)
```ts
const [response] = await Promise.all([
  page.waitForResponse((res) => res.url().includes('/api/cart') && res.request().method() === 'POST'),
  page.getByRole('button', { name: 'Add to cart' }).click(),
]);

expect(response.status()).toBe(201);
expect(response.request().postDataJSON()).toMatchObject({ sku: 'LAPTOP-1' });
```
> **Race Condition Trap:** Always wrap `waitForResponse` and the triggering `click()` in `Promise.all([...])` so the listener is registered *before* the request fires!

---

### Q28. Pattern 4: UI Mutation → Verify Backend Persistence via `GET` API
After submitting a form in the UI and asserting the success toast, issue `await request.get('/api/...')` to prove the backend actually persisted the record—not just updated client-side React state!

---

### Q29. `page.waitForResponse()` vs `page.route()` — when to use each?
- **`page.waitForResponse()` / `waitForRequest()`:** **Observe** real network traffic without changing it (use in true end-to-end integration tests).
- **`page.route()`:** **Intercept / mock / modify / abort** traffic (use for edge cases that are hard to trigger reliably on a real backend: `500`, `429`, slow network, empty state, offline).

---

### Q30. How do you mock API errors (500, 429, empty list, delayed response, network failure)?
```ts
// Simulate 500 Internal Server Error
await page.route('**/api/orders', (route) =>
  route.fulfill({ status: 500, json: { message: 'Database unavailable' } })
);

// Simulate slow API (loading spinner check)
await page.route('**/api/dashboard', async (route) => {
  await new Promise((r) => setTimeout(r, 3000));
  await route.continue();
});

// Simulate network abort / connection dropped
await page.route('**/api/analytics', (route) => route.abort('failed'));

// Simulate empty state
await page.route('**/api/notifications', (route) =>
  route.fulfill({ status: 200, json: [] })
);
```

---

### Q31. How do you modify a real API response dynamically?
```ts
await page.route('**/api/user/me', async (route) => {
  const realRes = await route.fetch();
  const data = await realRes.json();
  data.subscription = 'pro'; // Modify only one field; keep rest real!
  await route.fulfill({ response: realRes, json: data });
});
```

---

### Q32. How do you mock a specific GraphQL operation when all calls hit `/graphql`?
Inspect the POST body's `operationName` (or `query`) and pass unmatched operations through with `route.fallback()` or `route.continue()`:

```ts
await page.route('**/graphql', async (route) => {
  const body = route.request().postDataJSON();
  if (body?.operationName === 'GetNotifications') {
    await route.fulfill({
      status: 200,
      json: { data: { notifications: [] } },
    });
    return;
  }
  await route.continue();
});
```

---

### Q33. How do you share cookies/sessions between UI and API calls?
- **UI → API:** Use `page.request` or `context.request`—it automatically carries the browser context's cookies!
- **API → UI:** Call `await request.storageState({ path: '.auth/user.json' })` and load it into `browser.newContext({ storageState: '.auth/user.json' })` (or configure in `playwright.config.ts`).

---

## 6. Framework Architecture, Data-Driven & Debugging

### Q34. How do you design a reusable API Client (Service Object Model) with fixtures?
Just like Page Object Model for UI, wrap API endpoints in typed service classes:

```ts
// src/api/UsersApi.ts
import type { APIRequestContext } from '@playwright/test';

export class UsersApi {
  constructor(private readonly request: APIRequestContext) {}

  create(payload: { name: string; email: string }) {
    return this.request.post('/users', { data: payload });
  }
  getById(id: string) {
    return this.request.get(`/users/${id}`);
  }
  remove(id: string) {
    return this.request.delete(`/users/${id}`);
  }
}

// src/fixtures/api.fixture.ts
export const test = base.extend<{ usersApi: UsersApi }>({
  usersApi: async ({ request }, use) => {
    await use(new UsersApi(request));
  },
});
```
Benefits: typed contracts, single place to update endpoint paths, super readable tests, easy cleanup fixtures.

---

### Q35. How do you implement Data-Driven API testing?
```ts
const invalidEmails = [
  { label: 'empty string', email: '' },
  { label: 'missing @', email: 'alice.example.com' },
  { label: 'missing domain', email: 'alice@' },
];

for (const { label, email } of invalidEmails) {
  test(`rejects invalid email (${label})`, async ({ request }) => {
    const res = await request.post('/users', { data: { name: 'Test', email } });
    expect(res.status()).toBe(400);
  });
}
```
You can also load test matrices from JSON/CSV files (using `csv-parse/sync`). Always ensure each generated test has a **unique title**.

---

### Q36. How do you debug API tests in Playwright?
- **Trace Viewer (`trace: 'on-first-retry'`):** Records every `APIRequestContext` call including method, URL, headers, request payload, status, and response body!
- **`failOnStatusCode: true`:** Optional per-request flag that immediately throws an error with context on non-2xx responses (useful for setup calls).
- **`maxRedirects: 0`:** Useful when asserting `301`/`302` redirect status & `Location` headers directly instead of following redirects automatically.
- **Attach response body on failure:** Use `testInfo.attach('response.json', { body: await res.text(), contentType: 'application/json' })`.

---

## 7. Last-Minute Cheat Sheet

| Topic | Key Takeaway |
| :--- | :--- |
| API Contexts | `request` = isolated; `page.request` = shares browser cookies; `newContext()` = must call `dispose()` |
| Assertions | `expect(res).toBeOK()` (any 2xx) vs `expect(res.status()).toBe(201)` (exact contract) |
| Schema Validation | Use **Zod** or **Ajv** to catch unexpected field drops/type changes |
| GraphQL Trap | Always check `expect(json.errors).toBeUndefined()` — errors often return HTTP 200! |
| Race Condition | Wrap `page.waitForResponse(...)` + triggering click in `Promise.all([...])` |
| Observe vs Mock | `waitForResponse` = observe real traffic; `page.route` = mock/modify/abort |
| Hybrid Gold Pattern | API Setup → UI Action/Assert → API Persistence Check / Cleanup |
| Architecture | Service Object Model (`UsersApi`) injected via Playwright custom fixtures |
| Debugging | Trace Viewer captures full API request/response details automatically |
| Redirects | Pass `{ maxRedirects: 0 }` when verifying `301`/`302` + `Location` header |
