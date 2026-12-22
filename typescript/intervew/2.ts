
// Q20. What are Generics in TypeScript?
// Easy interview answer:

// Generics allow us to write reusable code that works with different data types while maintaining type safety.

// Instead of writing separate functions for strings, numbers, or arrays, we can write one generic function.

1. Simple example
Without Generics:

function getString(value: string): string {
    return value;
}

function getNumber(value: number): number {
    return value;
}

Using Generics:

function getValue<T>(value: T): T {
    return value;
}

console.log(getValue<string>("Hello"));
console.log(getValue<number>(100));
console.log(getValue<boolean>(true));

Explanation:

T is a placeholder for a data type.

When calling the function, TypeScript determines the actual type.

We can reuse the same function for different data types.

Type safety is maintained.

2. Real-world example (API response)
interface ApiResponse<T> {
    success: boolean;
    data: T;
}

interface User {
    id: number;
    name: string;
}

const response: ApiResponse<User> = {
    success: true,
    data: {
        id: 1,
        name: "John"
    }
};

Here, ApiResponse can work with User, Product, Order, or any other data type.

3. Generic with Array
function getFirstElement<T>(arr: T[]): T {
    return arr[0];
}

console.log(getFirstElement<number>([10, 20, 30]));
console.log(getFirstElement<string>(["A", "B", "C"]));

4. Generic with Constraints (Important)
Sometimes we want to restrict which types can be passed.

We use the extends keyword.

function getLength<T extends string | any[]>(value: T): number {
    return value.length;
}

console.log(getLength("Hello"));       // 5
console.log(getLength([10, 20, 30]));  // 3

// Error
// getLength(100);

Here, only strings and arrays are allowed.

5. Follow-up interview questions
Q1. Why do we use Generics?

To write reusable code while maintaining type safety.

Q2. What does T represent in Generics?

T is a type parameter that represents the actual data type passed to the function or interface.

Q3. What is the difference between any and Generics?

any

Generics

Disables type checking

Maintains type safety

Type information is lost

Type information is preserved

Less safe

More reliable

Q4. Can we use Generics with interfaces and classes?

Yes. Generics can be used with functions, interfaces, classes, and type aliases.





// Q21. How do you use Generic Constraints to require a length property?

// Generic constraints allow us to restrict the types passed to a generic function.

// We use the extends keyword to ensure that the input has a required property, such as length.

1. Simple code example
function getLength<T extends { length: number }>(value: T): number {
    return value.length;
}

console.log(getLength("Hello"));       // 5
console.log(getLength([10, 20, 30]));  // 3

// Valid: Object has length property
console.log(getLength({ length: 10 })); // 10

// Error: Number does not have length property
// console.log(getLength(100));


2. Explanation
- T represents a generic type.
- extends { length: number } restricts the input.
- Any type with a numeric length property is accepted.
- Types without a length property are rejected.
3. Why do we use it?
Suppose we want one function to work with strings, arrays, and custom objects.

Instead of writing separate functions, we can use generic constraints to make one reusable function.
Follow-up interview questions
Q1. What does extends mean in generic constraints?

It restricts the generic type to types that satisfy a particular condition.

Q2. Can we pass an object to this function?

Yes, provided the object has a length property of type number.

Q3. Will getLength(100) work?

No, because a number does not have a length property.


// Q22. Write a generic function to get a property from an object.

// We can use Generics with keyof to create a reusable function that gets a property value from an object.

// The keyof keyword gives us all the keys of an object as a union type.

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const user = {
    id: 1,
    name: "John",
    email: "pal@gmail.com",
}


// 2. Explanation
// Let's understand the important parts:
// - T represents the object type.
// - K extends keyof T ensures that the key must exist in the object.
// - T[K] represents the type of the selected property.
// - obj[key] returns the actual property value.
3. Real-world example
const product = {
    id: 101,
    name: "Laptop",
    price: 50000,
    available: true
};

const productName = getProperty(product, "name");
const productPrice = getProperty(product, "price");

console.log(productName);  // Laptop
console.log(productPrice); // 50000


TypeScript automatically understands:
- productName is a string.
- productPrice is a number.
4. Follow-up interview questions
Q1. What is keyof in TypeScript?

It returns the keys of an object type as a union of string, number, or symbol literal types.

Example:
type User = {
    id: number;
    name: string;
};

type UserKeys = keyof User;

// "id" | "name"


Q2. What is T[K]?

It is called an indexed access type. It gives us the type of a particular property.

Q3. Why do we use K extends keyof T?

To ensure that only valid object keys can be passed to the function.






Q25. What is keyof in TypeScript?
Easy interview answer:

keyof is a TypeScript operator that extracts all the keys of an object type and returns them as a union of string or number literal types (or symbols).

It is commonly used with Generics to ensure that we access only valid object properties.
1. Simple example
interface User {
    id: number;
    name: string;
    email: string;
}

type UserKeys = keyof User;

// Result: "id" | "name" | "email"


Here, keyof User gives us all the property names of the User interface.
2. Real-world example (Important for interviews)
function getProperty<T, K extends keyof T>(
    obj: T,
    key: K
): T[K] {
    return obj[key];
}

const user = {
    id: 1,
    name: "John",
    email: "john@gmail.com"
};

console.log(getProperty(user, "name")); // John
console.log(getProperty(user, "id"));   // 1

// Error: age does not exist
// getProperty(user, "age");


Explanation:
- T represents the object type.
- keyof T gives all available keys.
- K extends keyof T ensures only valid keys are accepted.
- T[K] returns the type of the selected property.





// Q27. What is as const in TypeScript?
Easy interview answer:

as const is a TypeScript feature that makes values readonly and preserves their exact literal types instead of converting them into general types like string or number.

In simple words, it prevents values from being changed and keeps their exact types.
1. Simple example
Without as const:
let status = "SUCCESS";

// TypeScript infers string
status = "FAILED"; // Allowed


With as const:
const status = "SUCCESS" as const;

// Type is exactly "SUCCESS"

// Error
// status = "FAILED";


2. Real-world example (Payment Status)
const PaymentStatus = {
    SUCCESS: "SUCCESS",
    FAILED: "FAILED",
    PENDING: "PENDING"
} as const;

type PaymentStatusType =
    typeof PaymentStatus[keyof typeof PaymentStatus];

function processPayment(status: PaymentStatusType) {
    console.log(status);
}

processPayment("SUCCESS"); // Valid

// Error
// processPayment("INVALID");


Explanation:
- as const makes object properties readonly.
- typeof gets the object's type.
- keyof gets all property names.
- typeof PaymentStatus[keyof typeof PaymentStatus] extracts the union of its values.













TypeScript Utility Types: Interview Q&A

I'll use this User type in all the examples:

ts
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}
28. What are utility types?

Answer: Utility types are built-in generic helpers in TypeScript that transform an existing type into a new one, so you don't have to rewrite types by hand. They make types shorter, reusable, and in sync with the original.

ts
type UserPreview = Pick<User, "id" | "name">; // new type derived from User
29. Explain Partial<T>

Answer: It makes all properties optional. It's useful for update or patch operations where you send only some fields.

ts
type PartialUser = Partial<User>;
// { id?: number; name?: string; email?: string; age?: number }

function updateUser(id: number, changes: Partial<User>) {}
updateUser(1, { name: "Ravi" }); // OK
30. Explain Required<T>

Answer: It makes all properties required, including the optional ones. It's the opposite of Partial.

ts
type RequiredUser = Required<User>;
// { id: number; name: string; email: string; age: number }

const u: RequiredUser = { id: 1, name: "A", email: "a@x.com" }; // Error: age missing
31. Explain Pick<T, K>

Answer: It creates a new type by selecting only certain properties from T.

ts
type UserCard = Pick<User, "id" | "name">;
// { id: number; name: string }

const card: UserCard = { id: 1, name: "Ravi" };
32. Explain Omit<T, K>

Answer: It creates a new type by removing certain properties from T. It's the opposite of Pick.

ts
type UserWithoutEmail = Omit<User, "email">;
// { id: number; name: string; age?: number }

type CreateUserDTO = Omit<User, "id">; // id is generated by the server
33. Explain Record<K, T>

Answer: It creates an object type with keys of type K and values of type T. It's good for dictionaries and lookup maps.

ts
type Role = "admin" | "editor" | "viewer";

const permissions: Record<Role, boolean> = {
  admin: true,
  editor: true,
  viewer: false,
};
// Missing a role gives an error, so every key is enforced.

const usersById: Record<number, User> = {};
34. Explain Readonly<T>

Answer: It makes all properties read-only, so they can't be reassigned after creation. Note that it's shallow: nested objects can still be mutated.

ts
const user: Readonly<User> = { id: 1, name: "Ravi", email: "r@x.com" };

user.name = "Amit"; // Error: Cannot assign to 'name' because it is a read-only property
35. Difference between Partial, Required, Pick, and Omit

Answer: Partial and Required change whether properties are optional. Pick and Omit change which properties exist.

Utility	What it does	Result for User
Partial<T>	Makes all props optional	{ id?, name?, email?, age? }
Required<T>	Makes all props required	{ id, name, email, age }
Pick<T, K>	Keeps only the listed props	Pick<User, "id" | "name"> → { id, name }
Omit<T, K>	Removes the listed props	Omit<User, "email"> → { id, name, age? }
ts
type A = Partial<User>;               // everything optional
type B = Required<User>;              // everything required
type C = Pick<User, "id" | "name">;   // only id, name
type D = Omit<User, "email" | "age">; // id, name remain

One-line memory trick:

Partial / Required are about optionality (?).
Pick / Omit are about which keys are kept or removed.
Bonus: combining them (a common follow-up)
ts
// Update payload: can't change id, and all other fields are optional
type UpdateUserDTO = Partial<Omit<User, "id">>;

If you'd like, I can turn this into a downloadable doc or add a few more TypeScript interview questions (like ReturnType, Exclude, and Extract).