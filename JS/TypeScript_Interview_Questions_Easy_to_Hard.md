# TypeScript Interview Preparation: Easy to Hard

**Source:** *React Developer Interview Questions* PDF uploaded in this
conversation (page 1).\
**Purpose:** Collect the TypeScript-related questions from the source
and arrange them from easy to hard, with interview-ready explanations
and TypeScript examples.

> The source explicitly asks about TypeScript vs JavaScript, `interface`
> vs `type`, `any`/`unknown`/`never`, generics and constraints, utility
> types, unions/intersections, type guards, discriminated unions, type
> narrowing, runtime request validation, `tsconfig` strict mode,
> debounce, retry with exponential backoff, `Promise.all`, and React
> TypeScript typing. Related JavaScript async/output questions are
> included where they are useful for TypeScript coding rounds.

------------------------------------------------------------------------

## Level 1 --- Beginner: TypeScript fundamentals

### 1. What is TypeScript? Why use TypeScript instead of JavaScript?

**Answer:** TypeScript is JavaScript with a static type system. It helps
catch many mistakes while writing code, improves editor autocomplete,
and makes large applications easier to maintain. TypeScript is
compiled/transpiled to JavaScript, which runs in the browser or Node.js.

``` ts
let username: string = "Alex";
let age: number = 30;
let isActive: boolean = true;

function greet(name: string): string {
  return `Hello, ${name}`;
}
```

**JavaScript vs TypeScript**

  -----------------------------------------------------------------------
  JavaScript                          TypeScript
  ----------------------------------- -----------------------------------
  Dynamic typing                      Static type checking

  Many type errors appear at runtime  Many type errors are caught during
                                      development

  Types are not required              Types can be declared or inferred

  Runs directly in supported JS       Usually transpiled to JavaScript
  runtimes                            
  -----------------------------------------------------------------------

**Interview tip:** TypeScript does not replace runtime validation. Types
are removed during compilation.

### 2. What are the basic data types in TypeScript?

Common types include:

``` ts
let title: string = "Developer";
let count: number = 10;
let enabled: boolean = true;
let ids: number[] = [1, 2, 3];
let names: Array<string> = ["A", "B"];
let user: { name: string; age: number } = {
  name: "Sam",
  age: 25,
};
let nothing: null = null;
let notAssigned: undefined = undefined;
```

Other important types: `any`, `unknown`, `never`, `void`, tuples, enums,
unions, and literal types.

### 3. What is type inference?

**Answer:** TypeScript can infer a variable's type from its initial
value, so we do not always need to write the type explicitly.

``` ts
let city = "Bengaluru"; // inferred as string
let score = 100;        // inferred as number

// city = 10; // TypeScript error
```

Use explicit types when they improve clarity, especially for function
parameters, public APIs, and complex data structures.

### 4. What is the difference between `any`, `unknown`, and `never`?

-   `any`: disables type checking for that value. Use sparingly.
-   `unknown`: can hold any value, but must be checked before use.
-   `never`: represents a value that should never occur, such as a
    function that always throws or an impossible branch.

``` ts
let value1: any = "hello";
value1.toFixed(); // allowed by compiler, may fail at runtime

let value2: unknown = "hello";
// value2.toUpperCase(); // error until narrowed
if (typeof value2 === "string") {
  console.log(value2.toUpperCase());
}

function fail(message: string): never {
  throw new Error(message);
}
```

**Easy way to remember:** `any` = trust me; `unknown` = check first;
`never` = impossible.

### 5. What is the difference between `void` and `never`?

`void` means a function does not return a useful value. `never` means
the function cannot complete normally.

``` ts
function logMessage(message: string): void {
  console.log(message);
}

function throwError(message: string): never {
  throw new Error(message);
}
```

### 6. What is the difference between `interface` and `type`?

Both can describe object shapes. `interface` is commonly used for object
contracts and can be extended or declaration-merged. `type` can describe
unions, intersections, primitives, tuples, and other type expressions.

``` ts
interface User {
  id: number;
  name: string;
}

interface Admin extends User {
  permissions: string[];
}

type Status = "pending" | "success" | "failed";

type Employee = User & {
  department: string;
};
```

**Interview answer:** I use interfaces for object contracts that may be
extended, and type aliases for unions, intersections, and more complex
type compositions. Both are valid for many object shapes.

### 7. What are optional and readonly properties?

-   `?` makes a property optional.
-   `readonly` prevents reassignment of that property after
    initialization (at compile time).

``` ts
interface Product {
  readonly id: number;
  name: string;
  description?: string;
}

const product: Product = { id: 1, name: "Laptop" };
product.name = "Desktop";
// product.id = 2; // TypeScript error
```

### 8. What are arrays and tuples?

An array contains zero or more values of a specified element type. A
tuple describes an array with a fixed structure and known positions.

``` ts
const scores: number[] = [80, 90, 95];
const userRecord: [number, string, boolean] = [1, "Mia", true];
```

------------------------------------------------------------------------

## Level 2 --- Beginner to Intermediate: Functions and object types

### 9. How do you type function parameters and return values?

``` ts
function add(a: number, b: number): number {
  return a + b;
}

const formatUser = (name: string, age?: number): string => {
  return age === undefined ? name : `${name} (${age})`;
};
```

### 10. How do you type an object?

``` ts
type UserProfile = {
  id: number;
  name: string;
  email?: string;
};

function printUser(user: UserProfile): void {
  console.log(user.name);
}
```

### 11. How do you type callbacks?

``` ts
type ClickHandler = (eventName: string, count: number) => void;

function registerHandler(handler: ClickHandler): void {
  handler("save", 1);
}

registerHandler((name, count) => {
  console.log(name, count);
});
```

### 12. What are union and intersection types?

A **union** (`|`) means a value can be one of several types. An
**intersection** (`&`) combines requirements from multiple types.

``` ts
type Id = string | number;

function printId(id: Id): void {
  console.log(id);
}

type HasName = { name: string };
type HasEmail = { email: string };

type Contact = HasName & HasEmail;

const contact: Contact = {
  name: "Ava",
  email: "ava@example.com",
};
```

### 13. What are literal types?

A literal type restricts a value to specific literal values.

``` ts
type Direction = "north" | "south" | "east" | "west";

function move(direction: Direction): void {
  console.log(direction);
}

move("north");
// move("up"); // error
```

### 14. What is an enum? What is an alternative?

Enums define a set of named constants. A string union or `as const`
object is often a lightweight alternative.

``` ts
enum OrderStatus {
  Pending = "PENDING",
  Paid = "PAID",
  Cancelled = "CANCELLED",
}

const status = OrderStatus.Paid;

const Role = {
  Admin: "ADMIN",
  User: "USER",
} as const;

type Role = (typeof Role)[keyof typeof Role];
```

### 15. What is type assertion?

A type assertion tells the compiler how you know a value should be
treated. It does not perform runtime conversion or validation.

``` ts
const input = document.querySelector("#email") as HTMLInputElement;
console.log(input.value);
```

Use assertions carefully. Prefer narrowing and runtime checks when data
is uncertain.

------------------------------------------------------------------------

## Level 3 --- Intermediate: Narrowing, guards, and reusable types

### 16. What is type narrowing?

Type narrowing is when TypeScript reduces a broad type to a more
specific type after checking it.

``` ts
function display(value: string | number): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  return value.toFixed(2);
}
```

### 17. What are type guards?

A type guard is a condition or function that helps TypeScript identify a
more specific type. Common guards include `typeof`, `instanceof`, the
`in` operator, and custom predicates.

``` ts
function isString(value: unknown): value is string {
  return typeof value === "string";
}

function printValue(value: unknown): void {
  if (isString(value)) {
    console.log(value.toUpperCase());
  }
}
```

### 18. What is a discriminated union?

A discriminated union combines object types that share a common literal
property. TypeScript uses that property to identify the correct variant.

``` ts
type ApiResult =
  | { status: "success"; data: string[] }
  | { status: "error"; message: string }
  | { status: "loading" };

function renderResult(result: ApiResult): string {
  switch (result.status) {
    case "success":
      return result.data.join(", ");
    case "error":
      return result.message;
    case "loading":
      return "Loading...";
  }
}
```

**Real-world use:** API states, payment status, form submission states,
and Redux action payloads.

### 19. How do you handle an impossible case with `never`?

Use an exhaustive check so adding a new union member forces you to
handle it.

``` ts
type Payment =
  | { type: "cash" }
  | { type: "card"; last4: string };

function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${JSON.stringify(value)}`);
}

function describePayment(payment: Payment): string {
  switch (payment.type) {
    case "cash":
      return "Cash payment";
    case "card":
      return `Card ending ${payment.last4}`;
    default:
      return assertNever(payment);
  }
}
```

### 20. What are generics in TypeScript?

Generics allow us to write reusable code while preserving the
relationship between input and output types.

``` ts
function identity<T>(value: T): T {
  return value;
}

const name = identity<string>("Alex");
const age = identity(30); // T inferred as number
```

**Interview answer:** Generics help build reusable, type-safe functions,
classes, and interfaces without losing type information.

### 21. How do you add constraints to generics using `extends`?

A generic constraint limits which types can be passed. For example,
require a `length` property.

``` ts
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

getLength("hello");
getLength([1, 2, 3]);
// getLength(123); // error: number has no length property
```

### 22. Write a generic function to get a property from an object.

``` ts
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

const user = { id: 1, name: "Alex" };

const userName = getProperty(user, "name"); // string
const userId = getProperty(user, "id");     // number
```

### 23. Write a generic Stack class.

``` ts
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }
}

const numberStack = new Stack<number>();
numberStack.push(10);
numberStack.push(20);
console.log(numberStack.pop()); // 20
```

### 24. Write a generic Queue class.

``` ts
class Queue<T> {
  private items: T[] = [];

  enqueue(item: T): void {
    this.items.push(item);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  peek(): T | undefined {
    return this.items[0];
  }

  get size(): number {
    return this.items.length;
  }
}

const queue = new Queue<string>();
queue.enqueue("first");
queue.enqueue("second");
console.log(queue.dequeue()); // first
```

### 25. What is `keyof`?

`keyof` creates a union of the keys of an object type.

``` ts
type Person = {
  id: number;
  name: string;
};

type PersonKeys = keyof Person; // "id" | "name"
```

### 26. What is `typeof` in a type position?

It obtains the type of an existing variable or value.

``` ts
const settings = {
  theme: "dark",
  pageSize: 20,
};

type Settings = typeof settings;
```

### 27. What is `as const`?

It tells TypeScript to infer literal, readonly types rather than
widening values.

``` ts
const config = {
  method: "GET",
  retries: 3,
} as const;

// config.method is "GET", not general string
```

------------------------------------------------------------------------

## Level 4 --- Intermediate to Advanced: Utility types

The source specifically names `Partial`, `Required`, `Pick`, `Omit`,
`Record`, and `Readonly`.

### 28. What are utility types?

Utility types are built-in generic types that transform existing types,
reducing duplication.

### 29. Explain `Partial<T>`.

Makes every property optional. Useful for update/patch payloads.

``` ts
interface User {
  id: number;
  name: string;
  email: string;
}

type UpdateUser = Partial<User>;

const update: UpdateUser = {
  email: "new@example.com",
};
```

### 30. Explain `Required<T>`.

Makes every property required.

``` ts
interface Profile {
  name: string;
  phone?: string;
}

type CompleteProfile = Required<Profile>;
```

### 31. Explain `Pick<T, K>`.

Selects only the specified properties.

``` ts
interface User {
  id: number;
  name: string;
  email: string;
}

type UserSummary = Pick<User, "id" | "name">;
```

### 32. Explain `Omit<T, K>`.

Creates a type excluding selected properties.

``` ts
type PublicUser = Omit<User, "email">;
```

### 33. Explain `Record<K, T>`.

Creates an object type whose keys are `K` and whose values are `T`.

``` ts
type UserRole = "admin" | "editor" | "viewer";

const permissions: Record<UserRole, string[]> = {
  admin: ["create", "read", "update", "delete"],
  editor: ["create", "read", "update"],
  viewer: ["read"],
};
```

### 34. Explain `Readonly<T>`.

Makes all properties readonly at the type level.

``` ts
type ReadonlyUser = Readonly<User>;

const userInfo: ReadonlyUser = {
  id: 1,
  name: "Alex",
  email: "alex@example.com",
};

// userInfo.name = "Sam"; // error
```

### 35. What is the difference between `Partial`, `Required`, `Pick`, and `Omit`?

  -----------------------------------------------------------------------
  Utility                 What it does            Typical use
  ----------------------- ----------------------- -----------------------
  `Partial<T>`            Makes all properties    Update payload
                          optional                

  `Required<T>`           Makes all properties    Complete configuration
                          required                

  `Pick<T, K>`            Keeps selected          List or summary DTO
                          properties              

  `Omit<T, K>`            Removes selected        Hide internal fields
                          properties              

  `Record<K, T>`          Maps keys to a value    Lookup/configuration
                          type                    map

  `Readonly<T>`           Makes properties        Immutable data contract
                          readonly                
  -----------------------------------------------------------------------

### 36. What are `Parameters`, `ReturnType`, and `Awaited`?

These utility types derive types from functions and promises.

``` ts
function createUser(name: string, age: number) {
  return { id: 1, name, age };
}

type CreateUserArgs = Parameters<typeof createUser>;
type CreatedUser = ReturnType<typeof createUser>;

type Resolved = Awaited<Promise<Promise<string>>>; // string
```

------------------------------------------------------------------------

## Level 5 --- Advanced: React with TypeScript

The source asks about typing props, children, event handlers,
`useState`, and `useRef`.

### 37. How do you type React component props?

``` tsx
type UserCardProps = {
  name: string;
  age: number;
  isActive?: boolean;
};

function UserCard({
  name,
  age,
  isActive = true,
}: UserCardProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
      <p>{isActive ? "Active" : "Inactive"}</p>
    </div>
  );
}
```

### 38. How do you type `children`?

``` tsx
import type { ReactNode } from "react";

type PanelProps = {
  title: string;
  children: ReactNode;
};

function Panel({ title, children }: PanelProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

`ReactNode` supports common renderable React content such as elements,
strings, numbers, and fragments.

### 39. How do you type React event handlers?

``` tsx
function SearchBox() {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value);
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Clicked", event.currentTarget);
  };

  return (
    <>
      <input onChange={handleChange} />
      <button onClick={handleClick}>Search</button>
    </>
  );
}
```

### 40. How do you type `useState`?

``` tsx
import { useState } from "react";

type User = {
  id: number;
  name: string;
};

function Example() {
  const [count, setCount] = useState<number>(0);
  const [user, setUser] = useState<User | null>(null);
  const [names, setNames] = useState<string[]>([]);

  return <button onClick={() => setCount((value) => value + 1)}>
    {count}
  </button>;
}
```

### 41. How do you type `useRef`?

``` tsx
import { useRef } from "react";

function SearchInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  function focusInput() {
    inputRef.current?.focus();
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>Focus</button>
    </>
  );
}
```

### 42. How do you type a custom hook?

``` tsx
import { useState } from "react";

function useCounter(initialValue: number = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((value) => value + 1);
  const decrement = () => setCount((value) => value - 1);

  return { count, increment, decrement };
}
```

TypeScript infers the return type. Add an explicit return type when it
improves a public contract or readability.

------------------------------------------------------------------------

## Level 6 --- Advanced: Runtime validation and compiler configuration

### 43. TypeScript types disappear at runtime. How do you validate an incoming API request body?

**Answer:** TypeScript checks types during development, but its types
are erased from the emitted JavaScript. An incoming HTTP request is
external data, so validate it at runtime using a schema library such as
Zod or class-validator.

**Example using Zod:**

``` ts
import { z } from "zod";

const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().positive(),
});

type CreateUserInput = z.infer<typeof createUserSchema>;

function handleRequest(body: unknown) {
  const result = createUserSchema.safeParse(body);

  if (!result.success) {
    return {
      status: 400,
      errors: result.error.flatten(),
    };
  }

  const user: CreateUserInput = result.data;

  return {
    status: 201,
    data: user,
  };
}
```

**Interview point:** Treat request bodies, query parameters, environment
variables, and third-party API responses as untrusted until validated.

### 44. What is `class-validator`?

`class-validator` validates class instances using decorators. It is
commonly used with NestJS DTOs.

``` ts
import { IsEmail, IsInt, IsString, Min } from "class-validator";

class CreateUserDto {
  @IsString()
  name!: string;

  @IsEmail()
  email!: string;

  @IsInt()
  @Min(1)
  age!: number;
}
```

In NestJS, this is commonly combined with `ValidationPipe` and
`class-transformer`.

### 45. What is `tsconfig.json`?

`tsconfig.json` configures the TypeScript compiler: which files to
compile, language target, module system, strictness, output, and other
compiler behavior.

Example:

``` json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "dist"
  },
  "include": ["src/**/*.ts"]
}
```

### 46. What does `strict` mode do?

`strict: true` enables a group of stronger type-checking options,
including checks such as `noImplicitAny` and `strictNullChecks`.

-   `noImplicitAny`: reports places where TypeScript would otherwise
    infer an implicit `any`.
-   `strictNullChecks`: makes `null` and `undefined` distinct types that
    must be handled.
-   `strictFunctionTypes`: checks function parameter compatibility more
    strictly.

**Interview answer:** I prefer strict mode because it catches more
errors early and makes contracts clearer.

------------------------------------------------------------------------

## Level 7 --- Advanced Coding Round: TypeScript implementations

### 47. Write a debounce function in TypeScript.

**Question:** A search input fires an API request on every keystroke.
How can you wait until the user stops typing?

**Answer:** Debounce delays execution until a specified time has passed
without another call.

``` ts
function debounce<T extends (...args: any[]) => void>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

const search = debounce((value: string) => {
  console.log("API call:", value);
}, 500);

search("rea");
search("react"); // only this call runs if within 500ms
```

**Complexity:** Each call does constant-time timer management: O(1)
work, excluding the callback.

### 48. Write a retry function with exponential backoff in TypeScript.

**Question:** What if an API call fails temporarily? Retry it,
increasing the wait after each failure.

``` ts
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function retry<T>(
  operation: () => Promise<T>,
  maxRetries: number,
  baseDelayMs: number
): Promise<T> {
  let attempt = 0;

  while (true) {
    try {
      return await operation();
    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const delay = baseDelayMs * 2 ** attempt;
      await sleep(delay);
      attempt++;
    }
  }
}

// Example
async function fetchData(): Promise<string> {
  const response = await fetch("/api/data");

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.text();
}

retry(fetchData, 3, 500)
  .then(console.log)
  .catch(console.error);
```

**Wait sequence:** 500 ms, 1000 ms, 2000 ms.\
**Production note:** Retry only appropriate failures; use a maximum
delay, optional jitter, timeouts, and idempotency for operations that
may be repeated.

### 49. Implement your own `Promise.all`.

**Question:** Implement a function that accepts promises and resolves
when all succeed, preserving input order. It rejects when any input
rejects.

``` ts
function myPromiseAll<T>(
  values: readonly (T | PromiseLike<T>)[]
): Promise<Awaited<T>[]> {
  return new Promise((resolve, reject) => {
    const results: Awaited<T>[] = [];
    let completed = 0;

    if (values.length === 0) {
      resolve(results);
      return;
    }

    values.forEach((value, index) => {
      Promise.resolve(value)
        .then((result) => {
          results[index] = result as Awaited<T>;
          completed++;

          if (completed === values.length) {
            resolve(results);
          }
        })
        .catch(reject);
    });
  });
}

// Example
myPromiseAll([
  Promise.resolve(10),
  Promise.resolve("hello"),
  30,
]).then(console.log); // [10, "hello", 30]
```

**Important points:** - Output order matches input order, not completion
order. - Empty input resolves immediately with `[]`. - The first
rejection rejects the returned promise. - It does not cancel the other
operations.

### 50. Flatten a deeply nested array without using `flat()`.

``` ts
type NestedArray<T> = T | NestedArray<T>[];

function flatten<T>(input: NestedArray<T>[]): T[] {
  const result: T[] = [];

  for (const item of input) {
    if (Array.isArray(item)) {
      result.push(...flatten(item as NestedArray<T>[]));
    } else {
      result.push(item as T);
    }
  }

  return result;
}

const nested: NestedArray<number>[] = [1, [2, [3, 4]], 5];

console.log(flatten(nested)); // [1, 2, 3, 4, 5]
```

**Time complexity:** O(n), where n is the total number of values and
nested array entries visited.\
**Space complexity:** O(n) for the output, plus recursion stack.

### 51. Write a generic API response type.

``` ts
type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

type User = {
  id: number;
  name: string;
};

const response: ApiResponse<User> = {
  success: true,
  data: {
    id: 1,
    name: "Alex",
  },
};
```

### 52. Write a type-safe API function.

``` ts
type User = {
  id: number;
  name: string;
};

async function getUser(id: number): Promise<User> {
  const response = await fetch(`/api/users/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  // This assertion describes the expected shape; it does not validate it.
  return (await response.json()) as User;
}
```

**Follow-up:** In production, validate `response.json()` with Zod or
another runtime schema rather than relying only on a type assertion.

------------------------------------------------------------------------

## Level 8 --- Advanced: Async TypeScript and output questions

These are related to the Node.js/JavaScript async questions in the
source and are useful in TypeScript interviews too.

### 53. What is the difference between Promise, async/await, and callbacks?

-   Callback: a function passed to another function to run later.
-   Promise: an object representing the eventual success or failure of
    an asynchronous operation.
-   `async/await`: syntax built on Promises that makes asynchronous code
    easier to read.

``` ts
function getMessage(): Promise<string> {
  return Promise.resolve("Hello");
}

async function main(): Promise<void> {
  try {
    const message = await getMessage();
    console.log(message);
  } catch (error) {
    console.error(error);
  }
}
```

### 54. Explain `Promise.all`, `allSettled`, `race`, and `any`.

  -----------------------------------------------------------------------
  Method                              Behavior
  ----------------------------------- -----------------------------------
  `Promise.all()`                     Fulfills when all fulfill; rejects
                                      on the first rejection

  `Promise.allSettled()`              Waits for all to settle; reports
                                      each result

  `Promise.race()`                    Settles with the first settled
                                      promise

  `Promise.any()`                     Fulfills with the first fulfilled
                                      promise; rejects if all reject
  -----------------------------------------------------------------------

``` ts
const tasks = [
  Promise.resolve("A"),
  Promise.reject(new Error("Failed")),
  Promise.resolve("C"),
];

Promise.allSettled(tasks).then(console.log);
```

### 55. How do you handle errors in async/await?

Use `try/catch`, and rethrow or convert errors when the caller needs to
handle them.

``` ts
async function loadUser(): Promise<void> {
  try {
    const response = await fetch("/api/user");

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const user: unknown = await response.json();
    console.log(user);
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error("Unknown error", error);
    }
  }
}
```

### 56. What happens if a Promise rejection is not handled?

It becomes an unhandled rejection. Runtime behavior and reporting depend
on the environment and configuration. Always handle expected failures
with `catch` or `try/catch`, and avoid silently swallowing errors.

### 57. Predict the output: synchronous code, Promise, and `setTimeout`.

``` ts
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");
```

**Output:**

``` text
A
D
C
B
```

**Why?** Synchronous code runs first, Promise callbacks run as
microtasks, and the timer callback runs later as a task.

------------------------------------------------------------------------

## Level 9 --- Hard: Interview scenario questions

### 58. How would you keep types consistent between frontend and backend?

**Answer:** Define shared contracts or generate types from a schema/API
specification. Validate external data at runtime. Avoid duplicating
manually maintained request and response shapes across services.

Possible approaches: - Shared TypeScript package in a monorepo. -
OpenAPI schema with generated clients. - Zod schemas shared by frontend
and backend where appropriate. - GraphQL schema and generated types.

### 59. How would you safely handle an API response whose shape is not known?

**Answer:** Treat it as `unknown`, validate it at runtime, then use the
validated type.

``` ts
const raw: unknown = await response.json();

const schema = z.object({
  id: z.number(),
  name: z.string(),
});

const parsed = schema.safeParse(raw);

if (!parsed.success) {
  throw new Error("Invalid API response");
}

console.log(parsed.data.name);
```

### 60. When should you avoid `any`?

Avoid `any` in API contracts, shared models, reusable libraries, and
business logic because it disables useful checks and allows unsafe
operations. Prefer `unknown`, generics, or a specific union type.

### 61. How do you design types for API loading, success, and error states?

Use a discriminated union so invalid combinations are harder to
represent.

``` ts
type RequestState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

function showState<T>(state: RequestState<T>): string {
  switch (state.status) {
    case "idle":
      return "Not started";
    case "loading":
      return "Loading";
    case "success":
      return "Loaded";
    case "error":
      return state.error;
  }
}
```

### 62. How do you prevent null and undefined errors?

Enable `strictNullChecks`, model optional values explicitly, and narrow
before accessing them.

``` ts
function getDisplayName(name: string | null | undefined): string {
  return name?.trim() || "Guest";
}
```

### 63. How do you make a function generic but still restrict its input?

Use `extends` to constrain the generic type to the minimum contract the
function needs.

``` ts
type HasId = { id: string | number };

function findById<T extends HasId>(
  items: T[],
  id: T["id"]
): T | undefined {
  return items.find((item) => item.id === id);
}
```

### 64. How do you make a TypeScript application safer in production?

**Interview-ready answer:** 1. Enable strict compiler settings. 2. Avoid
unnecessary `any` and unsafe assertions. 3. Validate API requests and
external responses at runtime. 4. Handle null, undefined, and rejected
Promises. 5. Keep shared API contracts consistent. 6. Add unit and
integration tests. 7. Use linting and type-checking in CI before
deployment.

------------------------------------------------------------------------

## Quick revision sheet

  -----------------------------------------------------------------------
  Topic                               One-line reminder
  ----------------------------------- -----------------------------------
  TypeScript                          JavaScript plus static type
                                      checking

  `interface` vs `type`               Object contracts vs flexible type
                                      composition

  `any`                               Turns off checking for a value

  `unknown`                           Must narrow before use

  `never`                             Impossible value / no normal return

  `void`                              No useful return value

  Union `\|`                          One of several types

  Intersection `&`                    Must satisfy all combined types

  Type guard                          Runtime check that narrows a type

  Discriminated union                 Shared literal field identifies the
                                      variant

  Generics                            Reusable code that preserves types

  `extends`                           Constrains a generic

  `keyof`                             Union of object keys

  `Partial`                           All properties optional

  `Required`                          All properties required

  `Pick`                              Select properties

  `Omit`                              Exclude properties

  `Record`                            Key-to-value object map

  `Readonly`                          Read-only properties at type level

  Zod                                 Runtime schema validation

  `strict`                            Enables stronger type checking

  `Promise.all`                       All succeed or aggregate rejects

  Debounce                            Run after calls stop for a delay

  Exponential backoff                 Increase retry delay after failures
  -----------------------------------------------------------------------

## Practice checklist

### Easy

-   [ ] Explain TypeScript and why it is used.
-   [ ] Explain primitive types, inference, `void`, and `never`.
-   [ ] Compare `any`, `unknown`, and `never`.
-   [ ] Compare `interface` and `type`.
-   [ ] Type functions, arrays, objects, and callbacks.

### Intermediate

-   [ ] Explain union and intersection types.
-   [ ] Write a type guard.
-   [ ] Explain discriminated unions and narrowing.
-   [ ] Write a generic function with `extends`.
-   [ ] Implement generic Stack and Queue.
-   [ ] Explain all six utility types from the source.

### Advanced

-   [ ] Type React props, children, events, `useState`, and `useRef`.
-   [ ] Validate an API body with Zod or class-validator.
-   [ ] Explain `strict` and important `tsconfig` settings.
-   [ ] Implement debounce and retry with exponential backoff.
-   [ ] Implement `Promise.all`.
-   [ ] Flatten a nested array without `flat()`.
-   [ ] Explain Promise combinators and async error handling.

------------------------------------------------------------------------

**Study order recommendation:** First master Levels 1--3, then utility
types and React typing, and finally practise the coding questions in
Levels 7--9 without looking at the solutions.
