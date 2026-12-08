# TypeScript Interview Master Guide

## Beginner to Advanced --- Theory, Practical Coding, Scenarios, and Senior-Level Questions

**Audience:** React, Node.js, MERN, Full-Stack, Senior Software
Engineer, and Tech Lead interviews.\
**Goal:** A self-contained study guide covering core TypeScript
concepts, practical coding, debugging, real-world application, and
interview questions.

**How to study:** For each concept, learn the definition, type the code
yourself, explain where you would use it, and state one limitation or
common mistake.

------------------------------------------------------------------------

## Contents

1.  Fundamentals
2.  Types and inference
3.  Primitive and special types
4.  Arrays, tuples, enums, and objects
5.  `type` vs `interface`
6.  Functions
7.  Unions, intersections, narrowing, and discriminated unions
8.  Generics
9.  `keyof`, `typeof`, indexed access, and mapped types
10. Conditional types, `infer`, and template literals
11. Utility types
12. Classes and OOP
13. Modules and declaration files
14. Type guards, assertions, and runtime validation
15. Async TypeScript and error handling
16. React and DOM TypeScript
17. Node.js and Express TypeScript
18. Compiler and `tsconfig`
19. Practical coding questions with solutions
20. Debugging/output questions
21. Real-world scenario questions
22. Senior/Tech Lead questions
23. Best practices and rapid revision
24. Mock interview bank and checklist

------------------------------------------------------------------------

# 1. TypeScript Fundamentals

### What is TypeScript?

TypeScript is a statically typed programming language built on
JavaScript. It adds a type system, interfaces, generics, access
modifiers, and compile-time checks. TypeScript is transformed into
JavaScript, which runs in browsers and Node.js.

``` ts
let userName: string = "Rishikesh";
let age: number = 32;

function greet(name: string): string {
  return `Hello ${name}`;
}
```

### Why use TypeScript?

-   Detect many type-related mistakes before runtime.
-   Improve autocomplete, navigation, and refactoring.
-   Make API and module contracts clear.
-   Improve maintainability in large applications and teams.
-   Help teams safely evolve shared code.

### TypeScript vs JavaScript

  -----------------------------------------------------------------------
  JavaScript                          TypeScript
  ----------------------------------- -----------------------------------
  Dynamic typing                      Static type checking

  Type errors often surface at        Many type errors are found before
  runtime                             runtime

  No built-in interface/type syntax   Interfaces, aliases, generics, etc.

  Runs directly in JS runtimes        Usually compiled/transformed to
                                      JavaScript
  -----------------------------------------------------------------------

**Important:** TypeScript does not guarantee bug-free code. Type
annotations are generally erased from emitted JavaScript. TypeScript
does not validate incoming JSON at runtime.

### Static typing

``` ts
let count: number = 10;
// count = "ten"; // Compile-time error
```

### Type inference

TypeScript infers a type from a value or context.

``` ts
let city = "Bangalore"; // string inferred
let total = 100;         // number inferred
// city = 10; // Error
```

### Type annotation

The developer explicitly declares a type.

``` ts
const isActive: boolean = true;

function add(a: number, b: number): number {
  return a + b;
}
```

### Contextual typing
- Contextual typing is a feature in TypeScript where TypeScript automatically determines the type of a variable or parameter based on the context in which it is used.

- In simple words: TypeScript understands the type from its surrounding code, so you don't need to explicitly define it.
``` ts
const numbers: number[] = [10, 20, 30];

numbers.forEach((num) => {
    console.log(num.toFixed(2));
});
```
We explicitly defined numbers as number[].\
TypeScript automatically infers that num is a number.\
We don't need to write (num: number).

``` ts
const names = ["Asha", "Ravi"];
names.forEach((name) => console.log(name.toUpperCase()));
// name is inferred as string
```
- If an interviewer asks "What is Contextual Typing in TypeScript?", you can answer:

- "Contextual typing is a feature in TypeScript where the compiler automatically determines the type of an expression based on its surrounding context. For example, when using an event listener, TypeScript automatically identifies the event parameter as MouseEvent without explicitly declaring its type. It helps reduce unnecessary type annotations and improves code readability."

### Contextual Typing vs Type Inference

| Contextual Typing | Type Inference |
|---|---|
| Type is determined from surrounding context. | Type is automatically determined from assigned values. |
| Example: Event callback parameter. | Example: Variable initialization. |

### Structural typing

Type compatibility is generally based on object shape, not just declared
type names.

``` ts
type Person = { name: string };

const employee = { name: "Ravi", department: "IT" };
const person: Person = employee; // Allowed
```

Fresh object literals can receive excess-property checks.

**Interview questions** 1. What is TypeScript and why do teams use it?
2. Is TypeScript a replacement for JavaScript? 3. Does TypeScript run
directly in the browser? 4. What is static typing? 5. Type inference vs
type annotation? 6. What is structural typing? 7. Can TypeScript prevent
every runtime error? Why not?

------------------------------------------------------------------------

# 2. Types and Inference

### Primitive types

``` ts
let name: string = "Rishikesh";
let age: number = 32;
let active: boolean = true;
let nothing: null = null;
let notAssigned: undefined = undefined;
let big: bigint = 100n;
let key: symbol = Symbol("key");
```

JavaScript numbers cover both integers and floating-point values;
TypeScript has no separate `int` and `float` types.

### Object types

``` ts
type User = {
  id: number;
  name: string;
  active: boolean;
  middleName?: string;
  readonly createdAt: Date;
};
```

-   `?` means the property may be absent.
-   `readonly` prevents reassignment through that type; it does not
    deeply freeze an object at runtime.
-   With `exactOptionalPropertyTypes`, absence and explicit `undefined`
    are treated differently unless `undefined` is included in the
    property type.

### Literal types

``` ts
type Direction = "left" | "right" | "up" | "down";

let direction: Direction = "left";
// direction = "forward"; // Error
```

### `const` and `as const`

``` ts
const status = "success"; // type "success"

const settings = {
  mode: "dark",
  retries: 3,
} as const;

// mode is "dark", retries is 3, properties are readonly in the type
```

`as const` does not freeze the object at runtime.

### Type widening
- Type widening is a process in TypeScript where a specific literal type is automatically converted into a more general type.
- In simple words: TypeScript converts a specific value type into a broader type so that the variable can hold other values of the same general type.

``` ts
let state = "loading";       // string
const fixedState = "loading"; // "loading"

let username = "Rishikesh";
const city = "Bangalore";

username = "Rahul"; // Allowed
// city = "Mumbai"; // Error

```

| Variable | Inferred type | Reason |
| --- | --- | --- |
| `let username` | `string` | Type widening |
| `const city` | `"Bangalore"` | `const` preserves the literal type because the variable cannot be reassigned |


### Interview questions

1.  What is type widening?
2.  What does `as const` do?
3.  `const` vs `readonly`?
4.  What is an optional property?
5.  What does `exactOptionalPropertyTypes` change?

------------------------------------------------------------------------

# 3. Special Types: `any`, `unknown`, `never`, `void`

### `any`

Disables most type checking for that value.

``` ts
let value: any = "hello";
value = 10;
value.toUpperCase(); // Compiles, but fails at runtime
```

Avoid using `any` as a shortcut.

### `unknown`

Can hold any value, but must be narrowed before using it as a specific
type.

``` ts
function printValue(value: unknown): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  }
}
```

### `void`

Usually describes a function that does not return a useful value.

``` ts
function logMessage(message: string): void {
  console.log(message);
}
```

### `never`

Represents a value that cannot occur. It is useful for functions that
always throw and exhaustive checks.

``` ts
function fail(message: string): never {
  throw new Error(message);
}
```

### `null` and `undefined`

With `strictNullChecks`, these are distinct types and must be handled
explicitly.

``` ts
function printName(name: string | null): void {
  if (name !== null) console.log(name.toUpperCase());
}
```

### Comparison

  -----------------------------------------------------------------------
  Type                    Meaning                 Typical use
  ----------------------- ----------------------- -----------------------
  `any`                   Opts out of most type   Legacy/interop code,
                          checking                sparingly

  `unknown`               Not yet known; requires External/untrusted
                          narrowing               values

  `never`                 No possible value       Exhaustiveness,
                                                  always-throwing
                                                  function

  `void`                  No useful return value  Logging/callback
                                                  functions

  `null`                  Intentional absence     Nullable domain value

  `undefined`             Missing/uninitialized   Optional/missing value
                          value                   
  -----------------------------------------------------------------------

**Interview questions** 1. `any` vs `unknown`? 2. `unknown` vs a generic
type parameter? 3. `void` vs `never`? 4. When do you use `never`? 5. Why
enable `strictNullChecks`? 6. Why is `object` not the same as `{}`?

------------------------------------------------------------------------

# 4. Arrays, Tuples, Enums, and Objects

### Arrays

``` ts
const scores: number[] = [80, 90, 95];
const names: Array<string> = ["Asha", "Ravi"];
const ids: readonly number[] = [1, 2, 3];
```

`number[]` and `Array<number>` are equivalent for ordinary use.

### Tuples

A tuple defines a known sequence of positions and types.

``` ts
type HttpResult = [statusCode: number, message: string];
const result: HttpResult = [200, "OK"];

type Coordinates = [number, number, number?];
```

### Enums

``` ts
enum UserRole {
  Admin = "ADMIN",
  Customer = "CUSTOMER",
  Support = "SUPPORT",
}

const role: UserRole = UserRole.Admin;
```

Enums normally create a runtime object. Numeric enums have reverse
mapping behavior. A union of string literals is a lightweight
alternative:

``` ts
type OrderStatus = "PENDING" | "PAID" | "CANCELLED";
```

### Interview questions

1.  Array vs tuple?
2.  Enum vs union of string literals?
3.  When would you use `readonly` arrays?
4.  What are excess-property checks?

------------------------------------------------------------------------

# 5. `type` vs `interface`

### Interface

``` ts
interface User {
  id: number;
  name: string;
}

interface Admin extends User {
  permissions: string[];
}
```

Interfaces can be reopened and merged through declaration merging.

### Type alias

``` ts
type UserId = string | number;

type User = {
  id: UserId;
  name: string;
};

type Admin = User & {
  permissions: string[];
};
```

Type aliases can represent unions, intersections, primitives, tuples,
mapped types, and conditional types.

  -----------------------------------------------------------------------
  `interface`                         `type`
  ----------------------------------- -----------------------------------
  Describes object/callable shapes    Can describe objects and many other
                                      type expressions

  Uses `extends`                      Uses intersections (`&`) for
                                      composition

  Supports declaration merging        No interface-style declaration
                                      merging

  Good for extendable object          Good for unions and type
  contracts                           transformations
  -----------------------------------------------------------------------

**Practical convention:** Use interfaces for extendable object
contracts; use type aliases for unions, tuples, primitives, and complex
compositions. Consistency is more important than claiming one is always
superior.

**Interview questions** 1. Can an interface extend a type alias? 2. Can
a type alias extend an interface? 3. What is declaration merging? 4. Can
an interface directly represent a union? 5. Which would you choose for
API DTOs and why?

------------------------------------------------------------------------

# 6. Functions and Function Typing

### Parameters and return types

``` ts
function multiply(a: number, b: number): number {
  return a * b;
}
```

### Optional, default, and rest parameters

``` ts
function welcome(name: string, title?: string): string {
  return title ? `Welcome ${title} ${name}` : `Welcome ${name}`;
}

function createUser(name: string, active = true) {
  return { name, active };
}

function total(...values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}
```

Optional parameters must follow required parameters.

### Function type alias and callback

``` ts
type Calculator = (a: number, b: number) => number;
const subtract: Calculator = (a, b) => a - b;

type User = { id: number; name: string };

function processUser(
  user: User,
  callback: (user: User) => void
): void {
  callback(user);
}
```

### Function overloads

``` ts
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  return String(value);
}
```

Overloads provide multiple public call signatures with one
implementation.

### `this` parameter

``` ts
interface Counter {
  value: number;
  increment(this: Counter): void;
}

const counter: Counter = {
  value: 0,
  increment() {
    this.value += 1;
  },
};
```

A TypeScript `this` parameter is compile-time only.

**Interview questions** 1. What is a function signature? 2. What are
overloads? 3. Arrow function vs normal function and `this`? 4. When is a
union better than overloads? 5. What are callback types?

------------------------------------------------------------------------

# 7. Union, Intersection, Narrowing, and Discriminated Unions

### Union (`|`): one of the types

``` ts
type Id = number | string;
```

### Intersection (`&`): combined requirements

``` ts
type HasName = { name: string };
type HasEmail = { email: string };
type Contact = HasName & HasEmail;
```

### Narrowing

``` ts
function display(value: string | number): string {
  if (typeof value === "string") return value.toUpperCase();
  return value.toFixed(2);
}
```

Common narrowing checks: `typeof`, `instanceof`, `in`, equality checks,
`Array.isArray`, and custom predicates.

### Discriminated union

``` ts
type ApiState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function renderState(state: ApiState): string {
  switch (state.status) {
    case "loading": return "Loading...";
    case "success": return state.data.join(", ");
    case "error": return state.message;
  }
}
```

### Exhaustive checking with `never`

``` ts
function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${String(value)}`);
}

function label(state: ApiState): string {
  switch (state.status) {
    case "loading": return "Loading";
    case "success": return "Done";
    case "error": return "Failed";
    default: return assertNever(state);
  }
}
```

### Custom type predicate

``` ts
type User = { id: number; name: string };

function isUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.id === "number" &&
         typeof candidate.name === "string";
}
```

The predicate must genuinely validate the claimed shape.

**Interview questions** 1. Union vs intersection? 2. What is narrowing?
3. What is a discriminated union? 4. Why is it useful for React state
and reducers? 5. How does `never` help with exhaustive switches?

------------------------------------------------------------------------

# 8. Generics: Basic to Advanced

Generics create reusable code while preserving relationships between
input and output types.

### Without generics

``` ts
function identity(value: any): any {
  return value;
}
```

The type relationship is lost.

### With generics

``` ts
function identity<T>(value: T): T {
  return value;
}

const a = identity<string>("Hello");
const b = identity(100); // inferred number
```

### Generic arrays and multiple parameters

``` ts
function firstItem<T>(items: T[]): T | undefined {
  return items[0];
}

function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}
```

### Generic constraints

``` ts
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

getLength("hello");
getLength([1, 2, 3]);
// getLength(10); // Error
```

### `keyof` constraint

``` ts
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

const user = { id: 1, name: "Ravi" };
const name = getProperty(user, "name"); // string
```

### Generic interface and class

``` ts
interface ApiResponse<T> {
  data: T;
  success: boolean;
}

type User = { id: number; name: string };

const response: ApiResponse<User[]> = {
  data: [{ id: 1, name: "Ravi" }],
  success: true,
};

class Repository<T extends { id: number }> {
  private items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  findById(id: number): T | undefined {
    return this.items.find((item) => item.id === id);
  }
}
```

### Generic defaults

``` ts
type ApiResult<T = unknown> = {
  data: T;
  error?: string;
};
```

### Interview questions

1.  What are generics?
2.  Why use generics instead of `any`?
3.  What does `T extends object` mean?
4.  What does `K extends keyof T` mean?
5.  What is a generic constraint?
6.  What are default generic parameters?
7.  When should you avoid generics?

------------------------------------------------------------------------

# 9. `keyof`, `typeof`, Indexed Access, and Mapped Types

### `keyof`

``` ts
type User = { id: number; name: string; active: boolean };
type UserKeys = keyof User; // "id" | "name" | "active"
```

### `typeof` in a type position

``` ts
const settings = { theme: "dark", retries: 3 };
type Settings = typeof settings;
```

This is distinct from JavaScript's runtime `typeof` operator.

### Indexed access

``` ts
type UserName = User["name"]; // string
type UserValue = User[keyof User]; // number | string | boolean
```

### Mapped types

``` ts
type Optional<T> = {
  [K in keyof T]?: T[K];
};

type Mutable<T> = {
  -readonly [K in keyof T]: T[K];
};

type RequiredFields<T> = {
  [K in keyof T]-?: T[K];
};
```

### Key remapping

``` ts
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type Person = { name: string; age: number };
type PersonGetters = Getters<Person>;
```

### `keyof typeof`

``` ts
const roles = {
  ADMIN: "admin",
  USER: "user",
} as const;

type RoleKey = keyof typeof roles; // "ADMIN" | "USER"
type RoleValue = (typeof roles)[RoleKey]; // "admin" | "user"
```

**Interview questions** 1. What does `keyof` return? 2. `typeof` in
value position vs type position? 3. What does `T[K]` mean? 4. What is a
mapped type? 5. What is key remapping?

------------------------------------------------------------------------

# 10. Conditional Types, `infer`, and Template Literal Types

### Conditional type

``` ts
type IsString<T> = T extends string ? true : false;

type A = IsString<string>; // true
type B = IsString<number>; // false
```

### Distributive conditional type

``` ts
type ToArray<T> = T extends unknown ? T[] : never;
type Result = ToArray<string | number>; // string[] | number[]
```

A conditional type distributes over a union when the checked type
parameter is naked on the left of `extends`.

### Stop distribution

``` ts
type ToArrayTogether<T> =
  [T] extends [unknown] ? T[] : never;

type Result = ToArrayTogether<string | number>;
// (string | number)[]
```

### `infer`

``` ts
type ElementOf<T> =
  T extends readonly (infer U)[] ? U : never;

type Item = ElementOf<readonly string[]>; // string
```

`infer` captures a type from a matched structure.

### Template literal types

``` ts
type EventName = "click" | "change";
type HandlerName = `on${Capitalize<EventName>}`;
// "onClick" | "onChange"
```

### Recursive types

``` ts
type DeepReadonly<T> =
  T extends (...args: never[]) => unknown ? T :
  T extends readonly unknown[] ? { readonly [K in keyof T]: DeepReadonly<T[K]> } :
  T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } :
  T;
```

This is illustrative. Production recursive types must deliberately
handle arrays, functions, `Date`, `Map`, `Set`, and recursion depth.

**Interview questions** 1. What is a conditional type? 2. What does
`infer` do? 3. Explain distributive conditional types. 4. How do you
stop distribution? 5. What are template literal types? 6. What is a
recursive type?

------------------------------------------------------------------------

# 11. Utility Types

Assume:

``` ts
type User = {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
};
```

  --------------------------------------------------------------------------------------------
  Utility                      Meaning                 Example
  ---------------------------- ----------------------- ---------------------------------------
  `Partial<T>`                 Makes all properties    `Partial<User>`
                               optional                

  `Required<T>`                Makes properties        `Required<SomeOptionalType>`
                               required                

  `Readonly<T>`                Makes properties        `Readonly<User>`
                               readonly                

  `Pick<T, K>`                 Keeps selected          `Pick<User, "id" \| "name">`
                               properties              

  `Omit<T, K>`                 Removes selected        `Omit<User, "passwordHash">`
                               properties              

  `Record<K, V>`               Maps keys to values     `Record<"admin" \| "user", string[]>`

  `Exclude<T, U>`              Removes matching union  `Exclude<Status, "pending">`
                               members                 

  `Extract<T, U>`              Keeps matching union    `Extract<A, string>`
                               members                 

  `NonNullable<T>`             Removes null and        `NonNullable<string \| null>`
                               undefined               

  `ReturnType<T>`              Gets function return    `ReturnType<typeof getUser>`
                               type                    

  `Parameters<T>`              Gets parameter tuple    `Parameters<typeof createUser>`

  `Awaited<T>`                 Unwraps Promise-like    `Awaited<Promise<string>>`
                               type                    

  `ConstructorParameters<T>`   Gets constructor        `ConstructorParameters<typeof C>`
                               arguments               

  `InstanceType<T>`            Gets instance type      `InstanceType<typeof C>`
  --------------------------------------------------------------------------------------------

Examples:

``` ts
type PublicUser = Pick<User, "id" | "name" | "email">;
type UpdateUser = Partial<Pick<User, "name" | "email">>;
type SafeUser = Omit<User, "passwordHash">;

type Status = "pending" | "success" | "error";
type FinalStatus = Exclude<Status, "pending">;
type ActiveStatus = Extract<Status, "success" | "error">;

async function getUsers() {
  return [{ id: 1, name: "Asha" }];
}

type Users = Awaited<ReturnType<typeof getUsers>>;
```

**Interview questions** 1. `Partial` vs `Required`? 2. `Pick` vs `Omit`?
3. `Exclude` vs `Extract`? 4. How do you remove password fields from an
API response type? 5. How do you derive a function's return type? 6. How
do you unwrap a Promise type?

------------------------------------------------------------------------

# 12. Classes and OOP

### Class and parameter properties

``` ts
class User {
  constructor(
    public id: number,
    public name: string
  ) {}

  greet(): string {
    return `Hello ${this.name}`;
  }
}
```

### Access modifiers

-   `public`: accessible everywhere; default.
-   `private`: accessible only within the declaring class in
    TypeScript's type system.
-   `protected`: accessible within the class and subclasses.
-   `readonly`: cannot be reassigned after initialization under type
    rules.

``` ts
class Account {
  public owner: string;
  private balance: number;
  protected accountType: string;
  readonly accountNumber: string;

  constructor(owner: string, balance: number, accountNumber: string) {
    this.owner = owner;
    this.balance = balance;
    this.accountNumber = accountNumber;
    this.accountType = "SAVINGS";
  }
}
```

TypeScript `private` is generally a compile-time restriction. JavaScript
`#privateField` provides runtime private-field semantics.

### Inheritance and override

``` ts
class Animal {
  constructor(public name: string) {}
  move(): void { console.log(`${this.name} moves`); }
}

class Dog extends Animal {
  override move(): void { console.log("Dog runs"); }
}
```

### Abstract class

``` ts
abstract class PaymentGateway {
  abstract pay(amount: number): Promise<boolean>;

  log(message: string): void {
    console.log(message);
  }
}

class CardGateway extends PaymentGateway {
  async pay(amount: number): Promise<boolean> {
    return amount > 0;
  }
}
```

### Interface implementation

``` ts
interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(message);
  }
}
```

  -----------------------------------------------------------------------
  Abstract class                      Interface
  ----------------------------------- -----------------------------------
  Can contain implementation and      Describes a type contract
  state                               

  Can have constructor                No runtime constructor
                                      implementation

  A class extends one class           A class can implement multiple
                                      interfaces

  Exists at runtime                   Type-only contract is erased
  -----------------------------------------------------------------------

### Composition vs inheritance

Use inheritance for genuine "is-a" relationships. Composition is often
more flexible when behavior is assembled from independent collaborators.

**Interview questions** 1. `private` vs `protected`? 2. TypeScript
`private` vs JavaScript `#private`? 3. Abstract class vs interface? 4.
What does `implements` do? 5. What does `override` do? 6. Composition vs
inheritance? 7. What are static members?

------------------------------------------------------------------------

# 13. Modules and Declaration Files

### Named/default exports

``` ts
// user.ts
export interface User {
  id: number;
  name: string;
}

export function getUser(): User {
  return { id: 1, name: "Ravi" };
}
```

``` ts
import { getUser, type User } from "./user";
```

### Type-only import

``` ts
import type { User } from "./types";
```

It is explicit that the import is used only as a type.

### Declaration files (`.d.ts`)

A declaration file describes types for JavaScript code or libraries
without implementing them.

``` ts
declare module "legacy-library" {
  export function calculate(value: number): number;
}
```

### `declare`

Declares that a value/module exists elsewhere; it does not create the
runtime implementation.

### Module augmentation

Extends an existing module's type declarations. The exact module name
depends on the library's types and version.

``` ts
import "express";

declare module "express-serve-static-core" {
  interface Request {
    userId?: string;
  }
}
```

**Interview questions** 1. What is a `.d.ts` file? 2. Named vs default
export? 3. What is `import type`? 4. What is module augmentation? 5.
What is declaration merging? 6. What are namespaces and why are ES
modules commonly preferred?

------------------------------------------------------------------------

# 14. Type Guards, Assertions, and Runtime Validation

### Built-in guards

``` ts
function format(value: string | number): string {
  if (typeof value === "string") return value.toUpperCase();
  return value.toFixed(2);
}

function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "Unknown error";
}
```

### `in` operator

``` ts
type Admin = { role: "admin"; permissions: string[] };
type Customer = { role: "customer"; customerId: number };

function handle(user: Admin | Customer): void {
  if ("permissions" in user) console.log(user.permissions);
  else console.log(user.customerId);
}
```

### Type assertion

``` ts
const element = document.getElementById("root") as HTMLDivElement;
```

An assertion does not convert or validate the value.

### Non-null assertion

``` ts
const root = document.getElementById("root")!;
```

This silences a nullability warning but the value can still be `null` at
runtime. Prefer an explicit check.

### Runtime validation

TypeScript types disappear at runtime. Treat external data as `unknown`
and validate it using a schema-validation library or a genuine type
guard.

``` ts
const response = await fetch("/api/user");
const raw: unknown = await response.json();
// Validate raw before using it as User.
```

**Interview questions** 1. Type guard vs type assertion? 2. Does
`as User` validate JSON? 3. Where should runtime validation happen? 4.
Why should API responses be treated as untrusted? 5. What is the
difference between compile-time and runtime safety?

------------------------------------------------------------------------

# 15. Async TypeScript and Error Handling

### Promise and async return types

``` ts
function getCount(): Promise<number> {
  return Promise.resolve(10);
}

async function getUserName(): Promise<string> {
  return "Ravi";
}
```

An `async` function always returns a Promise.

### Generic API response

``` ts
type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

type User = { id: number; name: string };

async function getUsers(): Promise<ApiResponse<User[]>> {
  return {
    success: true,
    data: [{ id: 1, name: "Ravi" }],
  };
}
```

This describes a trusted internal contract. Network JSON still needs
validation.

### Catch `unknown`

``` ts
async function loadData(): Promise<void> {
  try {
    // await request();
  } catch (error: unknown) {
    if (error instanceof Error) console.error(error.message);
    else console.error("Unexpected error", error);
  }
}
```

JavaScript can throw any value.

### Promise combinators

-   `Promise.all`: fulfills when all fulfill; rejects when an input
    rejects.
-   `Promise.allSettled`: waits for every input to settle.
-   `Promise.race`: settles with the first input to settle.
-   `Promise.any`: fulfills with the first fulfilled input; rejects with
    `AggregateError` if all reject.

``` ts
const results = await Promise.allSettled([getUsers(), getCount()]);

for (const result of results) {
  if (result.status === "fulfilled") console.log(result.value);
  else console.error(result.reason);
}
```

### Safe generic fetch boundary

``` ts
async function fetchJson<T>(
  url: string,
  validate: (value: unknown) => value is T
): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data: unknown = await response.json();
  if (!validate(data)) throw new Error("Invalid API response");

  return data;
}
```

A generic parameter alone cannot prove the server returned `T`.

**Interview questions** 1. Return type of an async function? 2.
`Promise.all` vs `allSettled`? 3. `Promise.race` vs `Promise.any`? 4.
Why is catch value `unknown`? 5. Does `fetchJson<User>()` validate a
response without a validator?

------------------------------------------------------------------------

# 16. DOM and React TypeScript

### DOM element

``` ts
const input = document.querySelector<HTMLInputElement>("#email");

if (input) console.log(input.value);
```

### Event typing

``` ts
const button = document.querySelector<HTMLButtonElement>("#save");

button?.addEventListener("click", (event: MouseEvent) => {
  console.log(event.currentTarget);
});
```

### React props

``` tsx
type UserCardProps = {
  name: string;
  age?: number;
  onSelect: (name: string) => void;
};

function UserCard({ name, age, onSelect }: UserCardProps) {
  return (
    <button onClick={() => onSelect(name)}>
      {name} {age ?? ""}
    </button>
  );
}
```

### `useState` with nullable state

``` tsx
import { useState } from "react";

type User = { id: number; name: string };

function UserPage() {
  const [user, setUser] = useState<User | null>(null);
  return <div>{user?.name ?? "No user selected"}</div>;
}
```

### React event types

``` tsx
function SearchBox() {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input onChange={handleChange} />
      <button type="submit">Search</button>
    </form>
  );
}
```

### `useRef`

``` tsx
const inputRef = useRef<HTMLInputElement>(null);
inputRef.current?.focus();
```

### Typed children

``` tsx
import type { ReactNode } from "react";

type PanelProps = { children: ReactNode };

function Panel({ children }: PanelProps) {
  return <section>{children}</section>;
}
```

### Safe Context

``` tsx
type AuthContextValue = {
  userId: string | null;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
```

### Typed reducer actions

``` ts
type State = { count: number };

type Action =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "reset"; payload: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "decrement": return { count: state.count - 1 };
    case "reset": return { count: action.payload };
    default: {
      const exhaustive: never = action;
      return exhaustive;
    }
  }
}
```

### Generic reusable component

``` tsx
type TableProps<T> = {
  rows: T[];
  getRowKey: (row: T) => string;
  renderRow: (row: T) => React.ReactNode;
};

function Table<T>({ rows, getRowKey, renderRow }: TableProps<T>) {
  return (
    <div>
      {rows.map((row) => (
        <div key={getRowKey(row)}>{renderRow(row)}</div>
      ))}
    </div>
  );
}
```

**React interview questions** 1. How do you type component props? 2. How
do you type optional props? 3. How do you type `useState` initialized
with `null`? 4. How do you type input and form events? 5. How do you
type `useRef`? 6. What is `ReactNode`? 7. How do you type Context
safely? 8. How do discriminated unions help reducers? 9. How do you
create a generic table/list component? 10. Why is `any` in props
dangerous?

------------------------------------------------------------------------

# 17. Node.js and Express TypeScript

### Express request body

``` ts
import express, { Request, Response, NextFunction } from "express";

const app = express();

type CreateUserBody = { name: string; email: string };

app.post(
  "/users",
  (req: Request<{}, {}, CreateUserBody>, res: Response, next: NextFunction) => {
    try {
      const { name, email } = req.body;
      res.status(201).json({ name, email });
    } catch (error) {
      next(error);
    }
  }
);
```

**Important:** Typing `req.body` does not validate actual incoming JSON.
Validate it at runtime.

### Service/repository contract

``` ts
type User = { id: string; name: string };

interface UserRepository {
  findById(id: string): Promise<User | null>;
  save(user: User): Promise<User>;
}

class UserService {
  constructor(private readonly repository: UserRepository) {}

  async getUser(id: string): Promise<User> {
    const user = await this.repository.findById(id);
    if (!user) throw new Error("User not found");
    return user;
  }
}
```

### Environment variables

``` ts
const portValue = process.env.PORT;

if (!portValue) throw new Error("PORT is required");

const port = Number(portValue);
if (!Number.isInteger(port) || port <= 0) {
  throw new Error("PORT must be a positive integer");
}
```

Do not blindly use `process.env.SECRET_KEY!`. Validate configuration at
startup.

### Typed middleware

``` ts
function requestLogger(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.log(req.method, req.path);
  next();
}
```

### Augmenting Express Request

``` ts
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: "ADMIN" | "USER";
      };
    }
  }
}
```

The property must be populated by authentication middleware and checked
before use.

### Typed events

``` ts
type DomainEvents = {
  "user.created": { userId: string; email: string };
  "order.paid": { orderId: string; amount: number };
};

function publish<K extends keyof DomainEvents>(
  eventName: K,
  payload: DomainEvents[K]
): void {
  // Publish to broker
}
```

Compile-time typing does not validate messages received from another
process.

### DTO vs database entity

``` ts
type UserEntity = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

type UserDto = Pick<UserEntity, "id" | "name" | "email">;
```

Do not expose persistence entities automatically as API responses.

**Backend interview questions** 1. How do you type an Express request
body? 2. Does the request generic validate JSON? 3. How do you type
environment variables safely? 4. How do you share types across
controller/service/repository? 5. How do you type Kafka/SQS messages? 6.
How do you prevent leaking database fields? 7. How do you type
authenticated user data? 8. How do you handle `unknown` in catch? 9. How
do you design a generic repository? 10. How do you maintain contracts
across microservices?

------------------------------------------------------------------------

# 18. Compiler, `tsconfig`, and Build

### Example strict `tsconfig.json`

``` json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "declaration": true,
    "outDir": "dist",
    "rootDir": "src"
  },
  "include": ["src/**/*.ts"],
  "exclude": ["node_modules", "dist"]
}
```

This is an example; `module` and `moduleResolution` must match the
actual runtime and package setup.

### Important compiler options

  -----------------------------------------------------------------------
  Option                              Purpose
  ----------------------------------- -----------------------------------
  `strict`                            Enables strict type-checking family

  `noImplicitAny`                     Reports implicit `any`

  `strictNullChecks`                  Treats null/undefined as distinct
                                      types

  `noUncheckedIndexedAccess`          Adds possible `undefined` to
                                      unchecked indexed access

  `exactOptionalPropertyTypes`        Distinguishes absent optional
                                      properties from explicit undefined

  `noImplicitOverride`                Requires `override` for overridden
                                      members

  `target`                            Emitted JavaScript syntax level

  `lib`                               Available built-in API declarations

  `module`                            Module output behavior

  `moduleResolution`                  How imported modules are found

  `declaration`                       Emits `.d.ts` files

  `outDir`                            Output directory

  `rootDir`                           Source root

  `sourceMap`                         Emits source maps

  `skipLibCheck`                      Skips checking dependency
                                      declaration files
  -----------------------------------------------------------------------

### Commands

``` bash
npx tsc --init
npx tsc
npx tsc --noEmit
npx tsc --watch
npx tsc --version
```

`--noEmit` type-checks without generating output.

### `target` vs `lib`

-   `target`: controls emitted JavaScript syntax level.
-   `lib`: controls which built-in API type declarations are available.

### `ts-node`, `tsx`, Vite, esbuild, SWC

These tools can execute or transform TypeScript in development/build
workflows. They do not all perform full TypeScript type checking. Keep a
dedicated check such as `tsc --noEmit` in CI when appropriate.

### `skipLibCheck`

Skips type checking declaration files from dependencies. It may speed
builds but does not fix incompatible application types.

**Interview questions** 1. What does `strict: true` enable? 2. `target`
vs `lib`? 3. `module` vs `moduleResolution`? 4. What does `noEmit` do?
5. Why use `noUncheckedIndexedAccess`? 6. Does a transpiler always
type-check? 7. What does `skipLibCheck` do?

------------------------------------------------------------------------

# 19. Practical Coding Questions with Solutions

Try each problem yourself first. Explain complexity and edge cases
aloud.

## 1. Reverse a string

``` ts
function reverseString(value: string): string {
  return value.split("").reverse().join("");
}
```

Time O(n), additional space O(n).

## 2. Check palindrome

``` ts
function isPalindrome(value: string): boolean {
  const normalized = value.toLowerCase().replace(/[^a-z0-9]/g, "");
  return normalized === normalized.split("").reverse().join("");
}
```

Clarify whether punctuation, spaces, and case should be ignored.

## 3. Find duplicates

``` ts
function findDuplicates(values: number[]): number[] {
  const seen = new Set<number>();
  const duplicates = new Set<number>();

  for (const value of values) {
    if (seen.has(value)) duplicates.add(value);
    else seen.add(value);
  }

  return [...duplicates];
}
```

Expected O(n) time and O(n) space.

## 4. Character frequency

``` ts
function charFrequency(value: string): Map<string, number> {
  const frequency = new Map<string, number>();

  for (const char of value) {
    frequency.set(char, (frequency.get(char) ?? 0) + 1);
  }

  return frequency;
}
```

## 5. Remove duplicates from an array

``` ts
function uniqueValues<T>(values: T[]): T[] {
  return [...new Set(values)];
}
```

For objects, `Set` compares object identity, not deep equality.

## 6. Second-largest distinct number

``` ts
function secondLargest(values: number[]): number | undefined {
  let largest = -Infinity;
  let second = -Infinity;

  for (const value of values) {
    if (value > largest) {
      second = largest;
      largest = value;
    } else if (value < largest && value > second) {
      second = value;
    }
  }

  return second === -Infinity ? undefined : second;
}
```

Clarify duplicate handling and the no-answer case.

## 7. Flatten one level

``` ts
function flattenOneLevel<T>(values: (T | T[])[]): T[] {
  return values.flat() as T[];
}
```

## 8. Deeply flatten nested array

``` ts
type NestedArray<T> = T | NestedArray<T>[];

function flattenDeep<T>(values: NestedArray<T>[]): T[] {
  const result: T[] = [];

  for (const value of values) {
    if (Array.isArray(value)) {
      result.push(...flattenDeep(value as NestedArray<T>[]));
    } else {
      result.push(value);
    }
  }

  return result;
}
```

Discuss recursion depth and iterative alternatives for extremely deep
data.

## 9. Generic first item

``` ts
function getFirst<T>(items: readonly T[]): T | undefined {
  return items[0];
}
```

## 10. Generic `groupBy`

``` ts
function groupBy<T, K extends PropertyKey>(
  items: T[],
  getKey: (item: T) => K
): Partial<Record<K, T[]>> {
  const result: Partial<Record<K, T[]>> = {};

  for (const item of items) {
    const key = getKey(item);
    (result[key] ??= []).push(item);
  }

  return result;
}

const people = [
  { name: "A", department: "IT" },
  { name: "B", department: "HR" },
  { name: "C", department: "IT" },
];

const grouped = groupBy(people, (person) => person.department);
```

`PropertyKey` includes string, number, and symbol. The result is partial
because not every possible key must exist.

## 11. Typed debounce

``` ts
function debounce<T extends (...args: never[]) => void>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;

  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}

const search = debounce((query: string) => console.log(query), 300);
search("typescript");
```

Explain closure, timer reset, argument preservation, cancellation, and
flushing. This example is designed for callbacks returning `void`;
async/value-returning debounce needs a deliberately designed contract.

## 12. Generic map

``` ts
function mapArray<T, U>(
  values: T[],
  transform: (value: T, index: number) => U
): U[] {
  const result: U[] = [];
  values.forEach((value, index) => result.push(transform(value, index)));
  return result;
}
```

## 13. Typed result union

``` ts
type Result<T, E = string> =
  | { success: true; data: T }
  | { success: false; error: E };

function printResult<T>(result: Result<T>): void {
  if (result.success) console.log(result.data);
  else console.error(result.error);
}
```

## 14. Generic repository

``` ts
interface Entity {
  id: string;
}

class InMemoryRepository<T extends Entity> {
  private readonly items = new Map<string, T>();

  save(item: T): void {
    this.items.set(item.id, item);
  }

  findById(id: string): T | undefined {
    return this.items.get(id);
  }

  delete(id: string): boolean {
    return this.items.delete(id);
  }

  findAll(): T[] {
    return [...this.items.values()];
  }
}
```

## 15. Type-safe event emitter

``` ts
type Events = {
  "user.created": { id: string; name: string };
  "order.paid": { orderId: string; amount: number };
};

class TypedEmitter<E extends { [K in keyof E]: unknown }> {
  private listeners: {
    [K in keyof E]?: Array<(payload: E[K]) => void>;
  } = {};

  on<K extends keyof E>(event: K, listener: (payload: E[K]) => void): void {
    (this.listeners[event] ??= []).push(listener);
  }

  emit<K extends keyof E>(event: K, payload: E[K]): void {
    this.listeners[event]?.forEach((listener) => listener(payload));
  }
}

const emitter = new TypedEmitter<Events>();
emitter.on("user.created", (user) => console.log(user.name));
emitter.emit("user.created", { id: "1", name: "Ravi" });
```

Production event emitters also need listener removal, error isolation,
async listener policy, and runtime validation for external messages.

## 16. `pluck` with `keyof`

``` ts
function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const users = [{ id: 1, name: "Asha" }, { id: 2, name: "Ravi" }];
const userNames = pluck(users, "name"); // string[]
```

## 17. DeepPartial

``` ts
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
```

This simple version also recursively transforms arrays and special
objects. Production types must decide how to handle arrays, functions,
`Date`, `Map`, `Set`, and other built-ins.

## 18. Type-safe config using `satisfies`

``` ts
type AppConfig = {
  environment: "development" | "production";
  port: number;
  enableLogs: boolean;
};

const config = {
  environment: "development",
  port: 3000,
  enableLogs: true,
} satisfies AppConfig;
```

`satisfies` checks compatibility while retaining a specific inferred
type.

## 19. Retry helper

``` ts
async function retry<T>(
  operation: () => Promise<T>,
  attempts: number
): Promise<T> {
  if (attempts < 1) throw new Error("attempts must be at least 1");

  let lastError: unknown;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await operation();
    } catch (error: unknown) {
      lastError = error;
    }
  }

  throw lastError;
}
```

Senior discussion: add exponential backoff, jitter, retryable-error
classification, cancellation, timeout, and observability. Do not blindly
retry non-idempotent operations.

## 20. Timeout wrapper

``` ts
function withTimeout<T>(
  promise: Promise<T>,
  milliseconds: number
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("Operation timed out")),
      milliseconds
    );

    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}
```

This rejects the wrapper but does not cancel the underlying operation.
Use APIs supporting `AbortSignal` when cancellation is required.

------------------------------------------------------------------------

# 20. Debugging and Output-Prediction Questions

Predict the result before reading the answer.

### 1

``` ts
let value: any = "hello";
value = 100;
console.log(value.toUpperCase());
```

**Answer:** Compiles because of `any`; throws at runtime because a
number has no `toUpperCase`.

### 2

``` ts
let value: unknown = "hello";
// value.toUpperCase();
```

**Answer:** Compile-time error. Narrow first with
`typeof value === "string"`.

### 3

``` ts
type User = { id: number; name: string };
const user: User = { id: 1, name: "Ravi", age: 30 };
```

**Answer:** A fresh object literal triggers an excess-property error for
`age`.

### 4

``` ts
function print(value: string | number) {
  if (typeof value === "string") return value.toUpperCase();
  return value.toFixed(2);
}
```

**Answer:** Valid; `typeof` narrows the union.

### 5

``` ts
type A = string | number;
type B = string & number;
```

**Answer:** `A` is a union; `B` is effectively `never`.

### 6

``` ts
type Status = "loading" | "success";
let status: Status = "loading";
status = "error";
```

**Answer:** Compile-time error; `"error"` is not part of the union.

### 7

``` ts
const values = [1, 2, 3];
const first = values[10];
```

**Answer:** Without `noUncheckedIndexedAccess`, `first` is generally
typed as `number`, although runtime value is `undefined`. With that
option, the type includes `undefined`.

### 8

``` ts
async function getValue() {
  return 10;
}
```

**Answer:** `Promise<number>`.

### 9

``` ts
type A = Partial<{ id: number; name: string }>;
```

**Answer:** Both properties are optional.

### 10

``` ts
type A = Exclude<"A" | "B" | "C", "B">;
```

**Answer:** `"A" | "C"`.

### 11

``` ts
const values = ["a", "b"] as const;
```

**Answer:** `readonly ["a", "b"]`, not general `string[]`.

### 12

``` ts
function fail(): never {
  throw new Error("failed");
}
```

**Answer:** It never completes with a normal return value.

### 13

``` ts
type Box<T> = { value: T };
type A = Box<string>;
```

**Answer:** `{ value: string }`.

### 14

``` ts
type IsArray<T> = T extends readonly unknown[] ? true : false;
type A = IsArray<string[]>;
```

**Answer:** `true`.

### 15

``` ts
const user = { id: 1, name: "Asha" };
type User = typeof user;
```

**Answer:** Approximately `{ id: number; name: string }`.

------------------------------------------------------------------------

# 21. Real-World Scenario-Based Questions

For each answer, use: **decision → code/design → real-world use →
trade-off/pitfall.**

### Scenario 1: API returns inconsistent data

**Question:** React expects `User`, but backend sometimes sends missing
or incorrectly typed fields. What do you do?

**Answer:** Treat response as `unknown`; validate with a runtime
schema/type guard; return a validated domain object or structured
validation error; handle invalid responses gracefully; log diagnostics;
fix the contract with backend. Do not simply use
`response.json() as User`.

### Scenario 2: User update API

``` ts
type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

type UpdateUserInput = Partial<Pick<User, "name" | "email">>;
type PublicUser = Pick<User, "id" | "name" | "email">;
```

Explain runtime validation and why password hashes must never be
exposed.

### Scenario 3: Model loading/success/error state

Use a discriminated union:

``` ts
type State<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };
```

It prevents invalid combinations unless those combinations are
explicitly modeled.

### Scenario 4: Common response wrapper

``` ts
type ApiResponse<T> = {
  success: boolean;
  data: T;
  traceId: string;
};
```

Discuss whether a discriminated success/error result is clearer when
payload shapes differ.

### Scenario 5: Generic repository

``` ts
interface Repository<T, ID> {
  findById(id: ID): Promise<T | null>;
  create(input: Omit<T, "id">): Promise<T>;
  update(id: ID, input: Partial<Omit<T, "id">>): Promise<T | null>;
  delete(id: ID): Promise<boolean>;
}
```

Discuss whether every entity shares the same create/update DTO
semantics.

### Scenario 6: Invalid Kafka/SQS message

Deserialize to `unknown`; validate at runtime; route invalid messages
according to dead-letter policy; log correlation IDs without secrets;
make handlers idempotent; define retry rules; version event schemas.

### Scenario 7: Share types between frontend and backend

Use a versioned shared package or generated API types; share public
contracts, not database entities; avoid coupling independently deployed
services; validate at network boundaries; use contract tests.

### Scenario 8: `any` spreading through a legacy codebase

Enable strictness incrementally; track `any`; prioritize external
boundaries/shared modules; replace with domain types and `unknown`; add
tests; migrate module by module; enforce standards in CI/reviews.

### Scenario 9: Nested PATCH settings

Use `DeepPartial` only if its semantics match the API. Decide whether
arrays are replaced, merged by key, or individually patched. TypeScript
cannot decide business merge semantics.

### Scenario 10: TypeScript build passes but production fails

Possible causes: invalid runtime data, missing environment variables,
module/build differences, unavailable runtime dependencies/APIs,
logic/concurrency/network/database errors. Use CI type checks, tests,
runtime validation, deployment checks, and monitoring.

### Scenario 11: Overloads, generics, or union?

-   Union: a value can be one of several types.
-   Generic: preserve a relationship between input and output.
-   Overload: expose multiple call signatures when return type depends
    on the call. Choose the simplest contract.

### Scenario 12: Strict null errors in old code

Find why value may be absent, handle null/undefined explicitly, narrow
before use, and use safe defaults only when correct. Avoid widespread
`!` assertions.

------------------------------------------------------------------------

# 22. Senior / Tech Lead Architecture Questions

### How would you introduce TypeScript into a large JavaScript codebase?

1.  Audit runtime, build tools, dependencies, and module system.
2.  Add TypeScript and establish compiler configuration.
3.  Start with new modules or low-risk leaf modules.
4.  Use interoperability options as required.
5.  Define shared domain/API contracts.
6.  Enable strict checks incrementally.
7.  Add type checks, tests, and linting to CI.
8.  Track migration progress; avoid unreviewable rewrites.

### How would you design a scalable TypeScript monorepo?

Discuss package boundaries, ownership of shared contracts, workspace
tooling, project references where appropriate, consistent config, build
caching, dependency direction, circular dependencies, versioning, and CI
checks.

### How do you prevent type duplication?

Use canonical domain contracts where appropriate, utility types for
mechanical transformations, API code generation where suitable, and
avoid one giant shared package that couples independent services.

### How do you handle API versioning?

Define explicit DTOs; use schema-first contracts where useful; make
additive backward-compatible changes; version breaking changes; validate
at runtime; use contract tests; monitor old clients before removing
fields.

### How do you ensure type safety across microservices?

TypeScript only protects code within a compilation boundary. It cannot
guarantee that another deployed service sends the expected data. Use
versioned schemas, runtime validation, compatibility tests,
observability, and safe rollout practices.

### How do you design error types?

Use domain-specific errors or discriminated result types. Include safe
error codes and metadata; never expose internal stack traces or
sensitive details to clients.

``` ts
type ServiceResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: { code: string; message: string } };
```

### How do you balance strict typing and delivery speed?

Use strict defaults for new code, type high-value boundaries, rely on
inference when clear, localize escape hatches, and migrate legacy
modules incrementally.

### How do you review TypeScript code?

Check external validation, unjustified `any`/assertions, nullable
handling, union narrowing, generic value, DTO boundaries, async/error
handling, public contract stability, and runtime tests.

### How do you improve compile performance?

Use incremental builds/project references where appropriate, avoid
unnecessarily complex type-level computation, maintain clear package
boundaries, avoid broad include patterns, use caching, and measure
before optimizing.

### Senior-level questions to practise aloud

1.  Explain structural typing.
2.  Explain type erasure and its impact.
3.  What are covariance and contravariance? Give a function example.
4.  `unknown` vs generic type parameter?
5.  Explain distributive conditional types.
6.  Design a generic API client.
7.  Type a plugin system.
8.  Model a state machine with discriminated unions.
9.  Type an event-driven architecture.
10. Manage shared contracts across independently deployed services.
11. Migrate a JavaScript monolith to strict TypeScript.
12. Handle runtime validation and schema evolution.
13. Type pagination, filtering, and sorting.
14. Prevent sensitive fields leaking through DTOs.
15. Structure types in a large React app.
16. Interface vs type vs class at runtime?
17. Explain declaration merging.
18. Debug an overly complex inferred type.
19. When use `satisfies` vs annotation vs assertion?
20. Which type-system features can make code harder to maintain?

------------------------------------------------------------------------

# 23. Best Practices and Rapid Revision

## Common mistakes

**Avoid `any` everywhere.** Use a domain type or `unknown` at untrusted
boundaries.

**Do not assume assertions validate data.** `JSON.parse(raw) as User`
does not inspect the JSON.

**Avoid non-null assertions as a default.** `user!.profile!.name`
silences checks without fixing runtime risk.

**Do not make everything generic.** Generics should express a useful
reusable relationship.

**Do not use enums for every fixed set automatically.** String literal
unions can be simpler for API values and application states.

**Do not expose database entities automatically.** Use DTOs.

**Do not assume interfaces exist at runtime.** They are erased.

**Do not ignore possibly missing indexed values.** Consider
`noUncheckedIndexedAccess`.

## Best practices

-   Enable `strict` for new projects.
-   Prefer `unknown` over `any` for untrusted values.
-   Use inference when clear.
-   Define explicit public API contracts.
-   Use discriminated unions for finite state models.
-   Use generics when they preserve meaningful relationships.
-   Validate at system boundaries.
-   Use `readonly` to communicate immutability intent.
-   Keep DTOs separate from persistence models.
-   Use `import type` for type-only imports.
-   Keep type-level abstractions understandable.
-   Add compile-time checks and runtime tests to CI.
-   Localize intentional escape hatches.

## Rapid revision table

  -----------------------------------------------------------------------
  Topic                               One-line answer
  ----------------------------------- -----------------------------------
  TypeScript                          JavaScript plus static type system
                                      and tooling

  Inference                           Compiler determines type from
                                      value/context

  Annotation                          Developer explicitly declares a
                                      type

  Structural typing                   Compatibility based on members

  `any`                               Opts out of most type checking

  `unknown`                           Must be narrowed before unsafe use

  `never`                             No possible value

  `void`                              No useful return value

  Union `\|`                          One of multiple possible types

  Intersection `&`                    Combined requirements

  `keyof`                             Union of property keys

  `typeof`                            Gets type of an existing value in
                                      type position

  `T[K]`                              Type of property K on T

  `interface`                         Extendable object contract;
                                      declaration merging

  `type`                              Alias for object, union, tuple,
                                      conditional, mapped, etc.

  Generic                             Reusable type parameter preserving
                                      relationships

  `extends` in generic                Constrains a generic parameter

  Type guard                          Runtime check that narrows type

  Assertion                           Compiler instruction; no runtime
                                      validation

  Discriminated union                 Union identified by common literal
                                      property

  Mapped type                         Transforms properties of another
                                      type

  Conditional type                    Selects type based on assignability

  `infer`                             Captures a type inside a
                                      conditional type

  `Partial<T>`                        Makes properties optional

  `Required<T>`                       Makes properties required

  `Pick<T,K>`                         Selects properties

  `Omit<T,K>`                         Removes properties

  `Record<K,V>`                       Maps keys to a value type

  `Exclude<T,U>`                      Removes matching union members

  `Extract<T,U>`                      Keeps matching union members

  `ReturnType<T>`                     Gets function return type

  `Parameters<T>`                     Gets function parameter tuple

  `Awaited<T>`                        Unwraps Promise-like type

  `as const`                          Preserves literal types and
                                      readonly inference

  `satisfies`                         Checks compatibility while
                                      retaining specific inference

  `.d.ts`                             Type declaration file

  `strict`                            Enables strict type-checking
                                      options

  `noEmit`                            Type-check without output

  Type erasure                        Type annotations removed from
                                      emitted JavaScript

  Runtime validation                  Checks actual data while program
                                      runs
  -----------------------------------------------------------------------

**Five comparisons to know perfectly:** `any` vs `unknown` vs `never` vs
`void`; `interface` vs `type`; union vs intersection; generic vs `any`;
type guard vs type assertion.

------------------------------------------------------------------------

# 24. Mock Interview Bank

Try to answer without looking at the earlier sections.

## Beginner (1--20)

1.  What is TypeScript?
2.  Why do companies use it?
3.  Is TypeScript compiled or interpreted?
4.  What is static typing?
5.  What is inference?
6.  What is an annotation?
7.  What are primitive types?
8.  `null` vs `undefined`?
9.  What is an optional property?
10. What is readonly?
11. What is a literal type?
12. What is an array type?
13. What is a tuple?
14. What is an enum?
15. What is a union?
16. What is an intersection?
17. What is an interface?
18. What is a type alias?
19. What is `any`?
20. What is `unknown`?

## Intermediate (21--45)

21. `interface` vs `type`?
22. What is structural typing?
23. What is type narrowing?
24. Explain `typeof`, `instanceof`, and `in`.
25. What is a discriminated union?
26. What is exhaustive checking?
27. What is `never`?
28. What is `void`?
29. What are function overloads?
30. What are generics?
31. Why generics instead of `any`?
32. What is a generic constraint?
33. Explain `keyof`.
34. Explain `typeof` in a type position.
35. What is indexed access?
36. What are mapped types?
37. What are conditional types?
38. What is `infer`?
39. `Partial`, `Required`, `Readonly`?
40. `Pick` vs `Omit`?
41. What is `Record`?
42. `Exclude` vs `Extract`?
43. What is `ReturnType`?
44. What is `Parameters`?
45. What is `Awaited`?

## Advanced (46--70)

46. Explain distributive conditional types.
47. How do you stop distribution?
48. Explain template literal types.
49. What is key remapping?
50. What is declaration merging?
51. What is module augmentation?
52. What is a declaration file?
53. TS `private` vs JS `#private`?
54. What is an abstract class?
55. What does `override` do?
56. Explain covariance and contravariance.
57. What is `satisfies`?
58. What does `as const` do?
59. What does `noUncheckedIndexedAccess` do?
60. What does `exactOptionalPropertyTypes` do?
61. What is type erasure?
62. Why is assertion not validation?
63. How do you type a generic repository?
64. How do you create a type-safe event emitter?
65. How do you model an API state machine?
66. How do you type a reusable React component?
67. How do you type Express request bodies?
68. How do you validate queue payloads?
69. How do you migrate a JS monolith?
70. How do you keep contracts safe across microservices?

## Practical coding (71--90)

71. Reverse a string.
72. Check palindrome.
73. Find array duplicates.
74. Count character frequency.
75. Remove duplicates.
76. Find second-largest distinct number.
77. Flatten a nested array.
78. Write generic `firstItem`.
79. Implement generic `groupBy`.
80. Implement generic `map`.
81. Implement `pluck` with `keyof`.
82. Create a generic repository.
83. Create a typed result union.
84. Create a typed event emitter.
85. Implement debounce.
86. Implement retry.
87. Implement timeout.
88. Create `DeepPartial` and explain limitations.
89. Create config using `satisfies`.
90. Write exhaustive switch using `never`.

## Scenario and leadership (91--100)

91. How do you validate inconsistent API responses?
92. How do you migrate `any`-heavy code safely?
93. How do you avoid leaking database fields?
94. How do you share frontend/backend types?
95. How do you handle event schema evolution?
96. How do you manage backward compatibility?
97. How do you design error types?
98. How do you improve TypeScript build performance?
99. How do you enforce standards in code review?
100. What are TypeScript's limitations and how do you mitigate them?

------------------------------------------------------------------------

# Final Preparation Checklist

Mark each item only after you can explain it and write a small example
without copying.

## Fundamentals

-   [ ] Explain TypeScript and JavaScript differences.
-   [ ] Explain inference, annotations, and structural typing.
-   [ ] Explain primitive, literal, array, tuple, and object types.
-   [ ] Explain `any`, `unknown`, `never`, `void`, `null`, and
    `undefined`.
-   [ ] Explain `type` vs `interface`.

## Core type system

-   [ ] Explain unions, intersections, and narrowing.
-   [ ] Write a discriminated union.
-   [ ] Implement a custom type guard.
-   [ ] Explain generics and constraints.
-   [ ] Use `keyof`, `typeof`, and indexed access.
-   [ ] Write mapped and conditional types.
-   [ ] Explain `infer` and distributive conditional types.
-   [ ] Use utility types.

## Application development

-   [ ] Type functions, callbacks, and overloads.
-   [ ] Type React props, state, refs, events, and context.
-   [ ] Type Express request/response contracts.
-   [ ] Type Promise-based functions and error handling.
-   [ ] Validate external API and queue payloads at runtime.
-   [ ] Separate DTOs from database models.

## Senior/Tech Lead

-   [ ] Explain strict compiler settings.
-   [ ] Plan JavaScript-to-TypeScript migration.
-   [ ] Design shared contracts and API versioning.
-   [ ] Explain type safety across microservices.
-   [ ] Review code for unsafe assertions and `any`.
-   [ ] Explain runtime limitations.
-   [ ] Solve at least 15 practical coding questions without help.

------------------------------------------------------------------------

# How to Answer in an Interview

Use this structure for conceptual questions:

1.  **Definition:** One or two clear sentences.
2.  **Code example:** A small example.
3.  **Real-world use:** Where you used or would use it.
4.  **Trade-off/pitfall:** One limitation or common mistake.

### Example: "What are generics?"

"Generics allow us to create reusable functions, classes, and interfaces
while preserving type safety. For example, a generic API response can
accept `User`, `Order`, or `Product` as its data type without losing the
actual data type. I use generics in API response wrappers, repositories,
reusable React components, and utility functions. Unlike `any`, generics
preserve the relationship between input and output types."

### Example: "What is the difference between `any` and `unknown`?"

"Both can represent values of any shape, but `any` disables type
checking, while `unknown` requires us to narrow or validate the value
before using it. I prefer `unknown` for API responses, JSON parsing, and
error handling because it forces us to check the data before trusting
it."

## Final advice

For a Senior Full Stack or Tech Lead interview, be ready to write a
generic function on a shared screen, explain why a type becomes
`string`/`unknown`/`never`, fix a compiler error, model API states with
discriminated unions, explain why assertions do not validate JSON,
design DTO/event contracts for Node.js services, and explain how you
would migrate a real project to strict TypeScript.

This guide is designed as a self-contained study resource. TypeScript
behavior can depend on the compiler version and project configuration,
so check the version used by the interviewer's project for
version-specific details.
