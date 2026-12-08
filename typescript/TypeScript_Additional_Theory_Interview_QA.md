# TypeScript Interview -- Additional Theory Questions & Answers

## Beginner-to-Advanced \| Senior Developer / Tech Lead Preparation

This guide contains 50 additional theory questions that extend a typical
TypeScript beginner-to-advanced interview guide. It focuses on compiler
internals, advanced type-system behaviour, functions and objects,
compiler configuration, and real-world engineering decisions.

> **Study tip:** Understand the reasoning behind each answer. In senior
> interviews, explain not only *what* a feature is, but also *when you
> would use it* and *what trade-offs it introduces*.

------------------------------------------------------------------------

# 1. TypeScript Compiler & Internal Working

## Q1. How does the TypeScript compiler work internally?

**Answer:**

The TypeScript compiler (`tsc`) processes TypeScript source code through
several stages:

1.  **Preprocessing and source loading:** It resolves the input files,
    imports, references, and compiler options.
2.  **Scanning (lexing):** It converts source characters into tokens
    such as identifiers, keywords, operators, and literals.
3.  **Parsing:** It converts tokens into an Abstract Syntax Tree (AST),
    representing the program's structure.
4.  **Binding:** It creates symbols and connects declarations with their
    scopes. This helps the compiler understand where variables,
    functions, and types are declared.
5.  **Type checking:** It checks type compatibility, inference, function
    calls, property access, and other type rules.
6.  **Transformation and emission:** It removes TypeScript-only syntax
    and emits JavaScript and, when configured, declaration files and
    source maps.

The exact output depends on `tsconfig.json` and the compiler options.

**Example:**

``` ts
const add = (a: number, b: number): number => a + b;
```

The emitted JavaScript is approximately:

``` js
const add = (a, b) => a + b;
```

The type annotations are erased.

## Q2. What happens during TypeScript compilation?

**Answer:**

When we run:

``` bash
tsc app.ts
```

TypeScript reads `app.ts`, parses it, builds compiler representations,
performs type checking, and emits JavaScript if emission is enabled and
allowed.

When we run:

``` bash
tsc
```

from a project directory, the compiler normally looks for
`tsconfig.json` and uses its configured project files and options.

Important distinction: Type checking and JavaScript emission are
separate concerns. With `noEmit: true`, TypeScript can check the project
without generating JavaScript.

## Q3. What is the difference between compile-time and runtime?

**Answer:**

-   **Compile-time** is when tools analyse and transform source code
    before it runs. TypeScript checks types at this stage.
-   **Runtime** is when the generated JavaScript executes in an
    environment such as Node.js or a browser.

Example:

``` ts
function greet(name: string) {
  return `Hello ${name}`;
}

greet(123); // TypeScript error
```

The type error is found at compile-time. However, TypeScript types do
not automatically validate values at runtime. If untrusted JavaScript or
external data calls this function with a number, runtime validation is
needed.

## Q4. Does TypeScript perform type checking at runtime?

**Answer:**

No. TypeScript's type system is primarily a static, compile-time system.
Type annotations are erased from emitted JavaScript.

For example:

``` ts
function printAge(age: number) {
  console.log(age);
}
```

The generated JavaScript does not contain a runtime check that `age` is
a number.

For data from an API, database, local storage, or user input, validate
the value at runtime using explicit checks or a validation library such
as Zod, Valibot, or Ajv.

## Q5. What is type erasure?

**Answer:**

Type erasure means TypeScript-only type information is removed when
JavaScript is emitted. Interfaces, type aliases, generic parameters, and
type annotations do not normally exist in the resulting JavaScript.

``` ts
interface User {
  id: number;
  name: string;
}

function getUser(user: User): User {
  return user;
}
```

Emitted JavaScript:

``` js
function getUser(user) {
  return user;
}
```

Because interfaces are erased, they cannot be used for runtime checks
such as `value instanceof User`.

## Q6. What is structural typing vs nominal typing?

**Answer:**

TypeScript primarily uses **structural typing**: two types are
compatible when their members have compatible shapes, even if they have
different names.

``` ts
type Point = { x: number; y: number };
type Coordinate = { x: number; y: number };

const point: Point = { x: 10, y: 20 };
const coordinate: Coordinate = point; // Allowed
```

**Nominal typing** means types are considered distinct because of their
declared identities, even when their structures match. TypeScript does
not provide general nominal typing for ordinary object types, but
branded types can approximate it.

## Q7. What is excess property checking?

**Answer:**

Excess property checking is an additional check TypeScript commonly
applies to fresh object literals assigned to a target object type. It
catches likely misspelled or unexpected property names.

``` ts
type User = {
  name: string;
};

const user: User = {
  name: "Asha",
  age: 25 // Error on this fresh object literal
};
```

If the object is first stored in a variable, ordinary structural
compatibility rules apply:

``` ts
const data = { name: "Asha", age: 25 };
const user: User = data; // Allowed
```

This is not an exact-object-type guarantee. If an application must
reject unknown fields at runtime, validate the data explicitly.

## Q8. What is the difference between assignability and type compatibility?

**Answer:**

-   **Type compatibility** is the set of rules TypeScript uses to decide
    whether one type can be used where another is expected.
-   **Assignability** describes whether a value of one type can be
    assigned to a variable or parameter of another type.

In everyday TypeScript discussions, the terms are closely related.
Compatibility rules include structural comparison, unions, literal
types, function parameter rules, and special cases such as `any`.

``` ts
let value: string | number;
value = "hello"; // Assignable
value = 42;      // Assignable
value = true;    // Not assignable
```

## Q9. What is declaration merging?

**Answer:**

Declaration merging is a TypeScript feature that combines multiple
declarations with the same name into one definition, where merging is
supported.

A common example is interface merging:

``` ts
interface User {
  id: number;
}

interface User {
  name: string;
}

const user: User = {
  id: 1,
  name: "Asha"
};
```

The resulting `User` interface contains both properties. Declaration
merging is useful for extending library types, but duplicate or
conflicting declarations can create confusing type definitions.

## Q10. What are `.d.ts` declaration files?

**Answer:**

A `.d.ts` file contains type declarations for JavaScript code. It
describes the types of modules, functions, classes, and objects without
providing their runtime implementation.

Example:

``` ts
// math.d.ts
export declare function add(a: number, b: number): number;
```

This tells TypeScript how `add` should be used. It does not implement
the function.

Declaration files are useful when consuming JavaScript libraries,
publishing TypeScript packages, or describing global APIs. The
`declaration` compiler option can generate declaration files from
TypeScript source.

------------------------------------------------------------------------

# 2. Advanced Type System

## Q11. What are covariance and contravariance?

**Answer:**

These terms describe how subtype relationships behave when types are
used inside another type, especially generic types and function types.

-   **Covariance:** A type constructor preserves the direction of the
    subtype relationship. If `Dog` is assignable to `Animal`, then a
    covariant `Producer<Dog>` can be used where `Producer<Animal>` is
    expected.
-   **Contravariance:** It reverses the direction. A function that can
    accept any `Animal` can safely be used where a function accepting
    only `Dog` is required.
-   **Invariance:** Neither direction is allowed.

Example:

``` ts
class Animal {}
class Dog extends Animal {}

type Producer<T> = () => T;

const dogProducer: Producer<Dog> = () => new Dog();
const animalProducer: Producer<Animal> = dogProducer; // Covariant
```

Variance depends on how a type parameter is used and on TypeScript's
compatibility rules.

## Q12. What is type variance in TypeScript?

**Answer:**

Variance describes how assignability between generic types changes when
their type arguments are related.

For example, if `Dog` extends `Animal`, variance determines whether
`Container<Dog>` can be assigned to `Container<Animal>`.

TypeScript often infers variance from how generic parameters are used.
TypeScript also supports `in` and `out` variance annotations in certain
type parameter declarations, but these are mainly useful for documenting
or controlling variance analysis in advanced generic type definitions.
They do not change runtime behaviour.

## Q13. What is bivariance?

**Answer:**

Bivariance means a type parameter is treated as compatible in both
directions, rather than only covariantly or contravariantly.

TypeScript retains some bivariant behaviour for function parameters in
specific contexts, notably method parameter checking, for compatibility
with common JavaScript and DOM patterns.

With `strictFunctionTypes`, function types are checked more strictly,
but method and constructor declarations are excluded from that stricter
parameter check.

**Interview point:** Bivariance can be convenient for compatibility, but
it can also permit assignments that are less safe than strict
contravariance.

## Q14. What is a branded type?

**Answer:**

A branded type is a technique used to distinguish values that have the
same underlying primitive type but represent different concepts.

``` ts
type UserId = number & { readonly __brand: "UserId" };
type OrderId = number & { readonly __brand: "OrderId" };

const userId = 101 as UserId;
// const orderId: OrderId = userId; // Error
```

Both values are numbers at runtime, but the brand makes them distinct to
the type checker.

Branded types are useful for IDs, currency units, validated email
addresses, and other domain-specific values. The assertion should be
placed behind a trusted constructor or validation function so invalid
values are not branded accidentally.

## Q15. What is the `satisfies` operator?

**Answer:**

The `satisfies` operator checks that an expression conforms to a type
without replacing the expression's inferred type with that target type.

``` ts
type Colors = "red" | "green" | "blue";

const theme = {
  primary: "red",
  secondary: "blue"
} satisfies Record<string, Colors>;

theme.primary; // Inferred as "red"
```

It is useful when you want to validate an object's shape while
preserving useful literal inference.

## Q16. What is the difference between `as`, `as const`, and `satisfies`?

**Answer:**

-   **`as SomeType`:** Tells the compiler to treat an expression as a
    specified type. It is a type assertion, not runtime validation.
-   **`as const`:** Prevents literal widening for the expression and
    makes object properties readonly and arrays readonly tuples.
-   **`satisfies SomeType`:** Checks that an expression is compatible
    with a type while preserving its more specific inferred type.

``` ts
type Status = "active" | "inactive";

const a = "active" as Status;
const b = "active" as const;
const c = { status: "active" } satisfies { status: Status };
```

Use `satisfies` for validating configuration objects, `as const` for
literal preservation, and assertions only when you have information the
compiler cannot establish.

## Q17. What are recursive types?

**Answer:**

A recursive type refers to itself. It is useful for representing nested
or tree-like data structures.

``` ts
type TreeNode = {
  value: string;
  children: TreeNode[];
};

const tree: TreeNode = {
  value: "root",
  children: [
    { value: "child", children: [] }
  ]
};
```

Common examples include trees, nested menus, JSON values, file systems,
and comments with replies.

## Q18. What is distributive conditional typing?

**Answer:**

A conditional type distributes over a union when the checked type is a
naked type parameter.

``` ts
type ToArray<T> = T extends unknown ? T[] : never;

type Result = ToArray<string | number>;
// string[] | number[]
```

The conditional is evaluated separately for `string` and `number`.

To prevent distribution, wrap the type parameter in a tuple:

``` ts
type ToArrayNonDistributive<T> =
  [T] extends [unknown] ? T[] : never;

type Result2 = ToArrayNonDistributive<string | number>;
// (string | number)[]
```

This distinction is important when building advanced utility and
conditional types.

## Q19. What is type-level programming?

**Answer:**

Type-level programming means using TypeScript's type system to compute,
transform, or validate types at compile-time.

It uses features such as:

-   Generics
-   Conditional types
-   Mapped types
-   `keyof` and indexed access types
-   Template literal types
-   `infer`

Example:

``` ts
type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

type User = {
  name: string;
  age: number;
};

type NullableUser = Nullable<User>;
```

This creates a new type in which every property can also be `null`.
Type-level programming can improve API safety, but overly complex types
can make code difficult to understand and slow down type checking.

## Q20. What is generic type inference?

**Answer:**

Generic type inference is when TypeScript determines a generic type
argument from the values passed to a function or from contextual
information, so the caller does not need to specify it manually.

``` ts
function identity<T>(value: T): T {
  return value;
}

const result = identity("hello");
// T is inferred as string
```

You can still provide the type argument explicitly when inference is
insufficient or when you want to control the result:

``` ts
const result2 = identity<number>(100);
```

------------------------------------------------------------------------

# 3. Advanced Functions & Objects

## Q21. What is function overload resolution?

**Answer:**

Function overload resolution is the process TypeScript uses to choose
the appropriate overload signature for a function call.

``` ts
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  return String(value);
}

format("hello");
format(100);
```

The first two declarations are overload signatures. The final
declaration is the implementation signature.

The implementation signature is not directly exposed as a callable
overload. TypeScript checks a call against the available overload
signatures and selects a compatible one.

## Q22. What is the difference between overloads and union types?

**Answer:**

A union type allows a parameter to accept multiple types in one
signature. Overloads provide multiple call signatures and can express
different input/output relationships.

**Union:**

``` ts
function parse(value: string | number): string {
  return String(value);
}
```

**Overloads:**

``` ts
function getValue(value: string): string;
function getValue(value: number): number;
function getValue(value: string | number): string | number {
  return value;
}
```

Use a union when the behaviour and return type are essentially the same
for all inputs. Use overloads when different input forms should provide
different return types or call patterns.

## Q23. What is the difference between optional properties and optional parameters?

**Answer:**

An optional property may be omitted from an object. An optional
parameter may be omitted from a function call.

``` ts
type User = {
  name: string;
  age?: number;
};

function greet(name: string, message?: string) {
  return `${message ?? "Hello"}, ${name}`;
}

const user: User = { name: "Asha" };
greet("Asha");
```

With `strictNullChecks`, reading an optional property or parameter
generally produces a type that includes `undefined`.

## Q24. What is an index signature?

**Answer:**

An index signature describes the type of values accessible through keys
of a particular type, commonly dynamic string keys.

``` ts
type Scores = {
  [studentName: string]: number;
};

const scores: Scores = {
  Asha: 90,
  Ravi: 85
};
```

Use index signatures when an object has dynamic keys. If you know the
exact keys, a normal object type or `Record<Keys, Value>` is often more
precise.

## Q25. What is an excess property check?

**Answer:**

It is a check TypeScript performs on fresh object literals to catch
properties that are not part of the expected object type.

``` ts
type Config = { debug: boolean };

const config: Config = {
  debug: true,
  mode: "development" // Error
};
```

It is related to structural typing but is a special diagnostic check for
fresh object literals. It does not mean TypeScript object types are
exact or sealed.

## Q26. What is the difference between `readonly` and `as const`?

**Answer:**

-   `readonly` marks a particular property or array type as non-writable
    through that type.
-   `as const` applies const-like inference to an entire literal
    expression: literal types are preserved, object properties become
    readonly, and arrays become readonly tuples.

``` ts
type User = {
  readonly id: number;
  name: string;
};

const user: User = { id: 1, name: "Asha" };
user.name = "Ravi"; // Allowed
// user.id = 2;     // Error

const settings = {
  mode: "dark",
  retries: 3
} as const;

// settings.mode = "light"; // Error
```

Neither feature freezes an object at runtime. Use `Object.freeze` or
another runtime mechanism if runtime immutability is required.

## Q27. What is the difference between shallow readonly and deep readonly?

**Answer:**

A normal `readonly` property prevents reassignment of that property, but
it does not automatically make nested objects readonly.

``` ts
type Settings = {
  readonly config: {
    theme: string;
  };
};

const settings: Settings = {
  config: { theme: "dark" }
};

// settings.config = { theme: "light" }; // Error
settings.config.theme = "light"; // Allowed
```

A recursive `DeepReadonly` mapped type can make nested properties
readonly at the type level:

``` ts
type DeepReadonly<T> = {
  readonly [K in keyof T]:
    T[K] extends object ? DeepReadonly<T[K]> : T[K];
};
```

This simplified version has limitations for functions, arrays, maps,
sets, and special object types. A production utility should define how
those cases are handled.

## Q28. What is the `this` parameter in TypeScript?

**Answer:**

TypeScript supports a special, compile-time-only `this` parameter that
specifies the expected type of `this` inside a function. It is not
emitted as a normal JavaScript parameter.

``` ts
interface User {
  name: string;
}

function printName(this: User) {
  console.log(this.name);
}

const user: User = { name: "Asha" };
printName.call(user);
```

It helps catch incorrect `this` usage, especially in callbacks and APIs
that depend on the calling context.

## Q29. What are assertion functions?

**Answer:**

Assertion functions are functions whose return type tells TypeScript
that a condition has been established if the function returns normally.
They commonly use `asserts`.

``` ts
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== "string") {
    throw new Error("Value must be a string");
  }
}

let input: unknown = "hello";
assertIsString(input);

input.toUpperCase(); // input is now known as string
```

They are useful for centralising runtime checks while narrowing types
for the rest of the code.

## Q30. What are user-defined type predicates?

**Answer:**

A user-defined type predicate is a function whose return type has the
form `parameterName is SomeType`. It tells TypeScript that a `true`
result means the value has the specified type.

``` ts
function isString(value: unknown): value is string {
  return typeof value === "string";
}

const value: unknown = "hello";

if (isString(value)) {
  console.log(value.toUpperCase());
}
```

Unlike an assertion function, a predicate returns a boolean and is
commonly used in `if` statements and array filtering.

------------------------------------------------------------------------

# 4. TypeScript Configuration & Compiler

## Q31. What is the purpose of `strict` mode?

**Answer:**

The `strict` option enables a family of stricter type-checking options
that help detect potential bugs.

``` json
{
  "compilerOptions": {
    "strict": true
  }
}
```

It includes checks such as `noImplicitAny`, `strictNullChecks`, and
`strictFunctionTypes`, among others.

For new applications, enabling strict mode is generally a good starting
point. Existing projects may need gradual migration and fixes.

## Q32. What is `noImplicitAny`?

**Answer:**

`noImplicitAny` reports an error when TypeScript would otherwise infer
an implicit `any` type.

``` ts
function greet(name) {
  return `Hello ${name}`;
}
```

With `noImplicitAny: true`, TypeScript reports that `name` has an
implicit `any` type.

Fix it by adding an annotation or providing enough context for
inference:

``` ts
function greet(name: string) {
  return `Hello ${name}`;
}
```

This option does not ban every explicit use of `any`; it prevents
silently inferred `any` types.

## Q33. What is `strictNullChecks`?

**Answer:**

When enabled, `null` and `undefined` are treated as distinct types. A
value that may be absent must be checked before being used as a definite
value.

``` ts
let name: string | null = null;

// name.toUpperCase(); // Error

if (name !== null) {
  name.toUpperCase(); // Safe
}
```

This helps prevent null and undefined runtime errors.

## Q34. What is `noUncheckedIndexedAccess`?

**Answer:**

This option adds `undefined` to the type of values accessed through
potentially missing index signatures or array indexes.

``` ts
const names = ["Asha", "Ravi"];
const first = names[0]; // string | undefined with this option

const item = names[10]; // string | undefined
```

It encourages developers to check whether an indexed value exists before
using it.

## Q35. What is `exactOptionalPropertyTypes`?

**Answer:**

This option distinguishes an omitted optional property from a property
explicitly assigned `undefined`.

``` ts
interface User {
  nickname?: string;
}

const a: User = {}; // Allowed
const b: User = { nickname: "Asha" }; // Allowed

// With exactOptionalPropertyTypes enabled:
const c: User = { nickname: undefined }; // Error
```

If explicit `undefined` should be allowed, write:

``` ts
interface User {
  nickname?: string | undefined;
}
```

This option is useful when object presence and absence have different
meanings, such as in update/patch APIs.

## Q36. What is the difference between `target` and `module` in `tsconfig.json`?

**Answer:**

-   `target` controls the JavaScript language version that TypeScript
    emits, such as ES2017 or ES2022.
-   `module` controls the module format and module-related output
    strategy, such as CommonJS or an ECMAScript module format.

Example:

``` json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext"
  }
}
```

The correct settings depend on the runtime, bundler, package
configuration, and deployment environment.

## Q37. What is `isolatedModules`?

**Answer:**

`isolatedModules` checks that each file can be safely transpiled
independently by tools that do not perform full-program TypeScript type
analysis.

It is useful when using transpilers such as Babel, SWC, or certain build
pipelines.

It does not itself perform the transpilation and does not replace normal
type checking. It reports patterns that may not work correctly with
single-file transpilation.

## Q38. What is the difference between `import type` and a normal import?

**Answer:**

`import type` explicitly imports something for type usage only. It is
erased from emitted JavaScript.

``` ts
import type { User } from "./types";

const user: User = {
  id: 1,
  name: "Asha"
};
```

A normal import can be used as a runtime value and may be emitted
depending on the module settings and compiler options.

Use `import type` to make type-only dependencies clear and avoid
accidentally creating runtime imports.

## Q39. What is module augmentation?

**Answer:**

Module augmentation allows you to extend the type declarations of an
existing module, often a third-party library.

Example:

``` ts
// express.d.ts
import "express";

declare module "express-serve-static-core" {
  interface Request {
    userId?: string;
  }
}
```

Now Express request objects can include the additional `userId` property
in the type system.

Module augmentation changes TypeScript's understanding of types; it does
not add the property at runtime. Your application must still assign the
property in actual code.

## Q40. What is the difference between `declare` and `export`?

**Answer:**

-   `declare` tells TypeScript that something exists in the runtime
    environment or another implementation, without providing its
    implementation in that declaration.
-   `export` makes a declaration available to consumers of a module.

Example:

``` ts
declare const API_URL: string;

export interface User {
  id: number;
}
```

`API_URL` is declared as an existing global value. `User` is exported as
a type from the module.

`declare` does not create a runtime variable. The runtime value must be
provided elsewhere.

------------------------------------------------------------------------

# 5. Real-World Senior Developer Questions

## Q41. How would you type an API response that can have success and error states?

**Answer:**

Use a discriminated union. A common discriminator such as `success`
allows TypeScript to narrow the response safely.

``` ts
type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: { message: string; code: string } };

type User = {
  id: number;
  name: string;
};

function handleResponse(response: ApiResponse<User>) {
  if (response.success) {
    console.log(response.data.name);
  } else {
    console.error(response.error.message);
  }
}
```

This prevents code from accessing success-only data on an error
response.

## Q42. How would you avoid using `any` in a large application?

**Answer:**

Prefer safer alternatives:

-   Use `unknown` when the value's type is not yet known.
-   Define interfaces or type aliases for domain models.
-   Use generics for reusable functions and services.
-   Use union types for multiple valid states.
-   Use type guards and runtime validation for external data.
-   Enable strict compiler options.
-   Create shared types for API contracts where appropriate.

`unknown` is safer than `any` because it requires narrowing before most
operations.

``` ts
function processValue(value: unknown) {
  if (typeof value === "string") {
    return value.toUpperCase();
  }
}
```

## Q43. How would you type a reusable API response handler using generics?

**Answer:**

Define a generic response shape so the same handler can work with
different data models.

``` ts
type ApiResponse<T> = {
  data: T;
  status: number;
  message: string;
};

async function getData<T>(url: string): Promise<ApiResponse<T>> {
  const response = await fetch(url);
  const data = await response.json() as T;

  return {
    data,
    status: response.status,
    message: "Request completed"
  };
}

type User = { id: number; name: string };

const result = await getData<User>("/api/users/1");
console.log(result.data.name);
```

**Important:** The assertion `as T` does not validate the JSON. In
production, validate external data at runtime before treating it as `T`.

## Q44. How would you validate an API response received from an external service?

**Answer:**

I would treat external data as `unknown`, validate its shape at runtime,
and only then use it as a trusted domain value.

For example, with a schema validation library:

``` ts
import { z } from "zod";

const UserSchema = z.object({
  id: z.number(),
  name: z.string()
});

type User = z.infer<typeof UserSchema>;

async function fetchUser(): Promise<User> {
  const response = await fetch("/api/user");
  const raw: unknown = await response.json();

  return UserSchema.parse(raw);
}
```

This protects the application from unexpected API responses. TypeScript
types alone cannot guarantee that external JSON has the expected shape.

## Q45. How would you design a reusable type-safe event emitter?

**Answer:**

Define an event map where each event name is associated with its payload
type. Then make `on` and `emit` generic over the event name.

``` ts
type AppEvents = {
  login: { userId: string };
  logout: { userId: string };
  message: { text: string; sender: string };
};

type Handler<T> = (payload: T) => void;

class EventEmitter<Events extends object> {
  private handlers: {
    [K in keyof Events]?: Handler<Events[K]>[];
  } = {};

  on<K extends keyof Events>(event: K, handler: Handler<Events[K]>) {
    const list = this.handlers[event] ?? [];
    list.push(handler);
    this.handlers[event] = list;
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]) {
    this.handlers[event]?.forEach(handler => handler(payload));
  }
}

const emitter = new EventEmitter<AppEvents>();

emitter.on("login", payload => {
  console.log(payload.userId);
});

emitter.emit("login", { userId: "U101" });
// emitter.emit("login", { text: "Hello" }); // Type error
```

This provides compile-time checking of event names and payloads. A
production emitter should also consider unsubscribe functions, listener
cleanup, error handling, and memory management.

## Q46. How would you handle dynamic object keys without using `any`?

**Answer:**

Use `Record`, index signatures, or generics depending on the shape of
the object.

``` ts
const scores: Record<string, number> = {
  Asha: 90,
  Ravi: 85
};

scores["John"] = 80;
```

For a known set of keys:

``` ts
type Status = "pending" | "success" | "failed";

const messages: Record<Status, string> = {
  pending: "Please wait",
  success: "Completed",
  failed: "Something went wrong"
};
```

Use `noUncheckedIndexedAccess` when you want indexed reads to account
for missing keys.

## Q47. How would you maintain type safety between frontend and backend?

**Answer:**

I would establish a shared API contract rather than manually duplicating
types in multiple places.

Possible approaches include:

1.  A shared TypeScript package for frontend and backend types.
2.  OpenAPI schemas with generated client types.
3.  GraphQL schemas with generated TypeScript types.
4.  Runtime schemas that can provide both validation and inferred
    TypeScript types.

For a MERN or Node.js application, a shared contract package or
schema-first validation approach can reduce mismatches.

However, shared compile-time types do not replace runtime validation at
system boundaries.

## Q48. How would you design reusable generic repository types?

**Answer:**

Define a common entity shape and use generics so repository methods can
work with different entity types.

``` ts
interface Entity {
  id: string;
}

interface Repository<T extends Entity> {
  findById(id: string): Promise<T | null>;
  findAll(): Promise<T[]>;
  save(entity: T): Promise<T>;
  delete(id: string): Promise<boolean>;
}

type User = Entity & {
  name: string;
  email: string;
};

class UserRepository implements Repository<User> {
  async findById(id: string): Promise<User | null> {
    return null; // Database implementation goes here
  }

  async findAll(): Promise<User[]> {
    return [];
  }

  async save(user: User): Promise<User> {
    return user;
  }

  async delete(id: string): Promise<boolean> {
    return true;
  }
}
```

This creates a reusable contract while keeping entity-specific data
strongly typed. In real projects, the repository interface should
reflect actual database and transaction requirements.

## Q49. How would you handle third-party libraries that don't have TypeScript definitions?

**Answer:**

I would follow this order:

1.  Check whether the library already includes TypeScript declarations.
2.  Search for community-maintained types, commonly through
    `@types/<package>`.
3.  If definitions are unavailable, create a local `.d.ts` declaration
    describing the API we actually use.
4.  Keep the declaration narrow and update it when the library changes.
5.  Avoid declaring everything as `any`, because that removes type
    safety.

Example:

``` ts
// custom-library.d.ts
declare module "custom-library" {
  export function initialize(apiKey: string): void;
}
```

The declaration describes the expected API; it does not implement or
validate the library.

## Q50. How would you prevent invalid states in a complex application using TypeScript?

**Answer:**

Use types that model only valid states. Discriminated unions are
particularly useful for workflows and state machines.

Instead of using unrelated booleans:

``` ts
type BadState = {
  isLoading: boolean;
  hasError: boolean;
  data?: string;
};
```

Use a discriminated union:

``` ts
type RequestState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function renderState(state: RequestState<string>) {
  switch (state.status) {
    case "idle":
      return "Not started";
    case "loading":
      return "Loading...";
    case "success":
      return state.data;
    case "error":
      return state.message;
  }
}
```

This prevents contradictory combinations such as `isLoading: true` and
`hasError: true` unless the model explicitly allows them.

For larger workflows, combine discriminated unions with state-machine
design, runtime validation, and exhaustive checking using `never`.

------------------------------------------------------------------------

# 6. Quick Revision -- Important Differences

  -----------------------------------------------------------------------
  Concept                             Key difference
  ----------------------------------- -----------------------------------
  Structural vs nominal typing        Compatibility by shape vs
                                      compatibility by declared identity

  Covariance vs contravariance        Preserves vs reverses subtype
                                      direction

  `any` vs `unknown`                  `any` bypasses checks; `unknown`
                                      requires narrowing

  `as` vs `satisfies`                 Assertion vs compatibility check
                                      that preserves inference

  `readonly` vs `as const`            Read-only property modifier vs
                                      const-like inference for a literal

  Overload vs union                   Multiple call signatures vs one
                                      signature accepting alternatives

  Type predicate vs assertion         Returns a boolean vs asserts a
  function                            condition or throws

  `target` vs `module`                JavaScript language target vs
                                      module output strategy

  Compile-time vs runtime             Static analysis/transformation vs
                                      actual program execution

  TypeScript type vs runtime schema   Compile-time contract vs runtime
                                      validation
  -----------------------------------------------------------------------

# 7. Suggested Preparation Order

For a senior-level interview, study in this order:

1.  Compiler internals, AST, type erasure, and declaration files.
2.  Structural typing, assignability, excess property checking, and
    declaration merging.
3.  Variance, branded types, `satisfies`, and distributive conditional
    types.
4.  Function overloads, type predicates, assertion functions, and
    recursive types.
5.  Strict compiler options and module configuration.
6.  API contracts, runtime validation, generic repositories, and
    type-safe event emitters.
7.  Practise explaining each concept with a small code example.

# 8. Self-Assessment Checklist

Use this checklist after studying each section:

-   [ ] I can explain the definition without memorising it.
-   [ ] I can write a small code example.
-   [ ] I can explain why the feature is useful.
-   [ ] I can explain a common mistake or limitation.
-   [ ] I can connect the concept to a real Node.js or React project.
-   [ ] I can answer at least one follow-up question.

------------------------------------------------------------------------

**Final interview advice:** For every theory question, practise
answering in this format:

1.  **Definition** -- What is it?
2.  **Reason** -- Why do we need it?
3.  **Example** -- Show a small code snippet.
4.  **Practical use** -- Where have you used it or where would you use
    it?
5.  **Limitation** -- What should developers be careful about?

This structure will help you give clear, confident answers in Senior
Software Engineer and Tech Lead interviews.
