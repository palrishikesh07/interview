// Q. How do you make a function generic but still restrict its input?
// Easy interview answer:

// In TypeScript, we use Generics with Constraints using the extends keyword.

// Generics allow a function to work with different data types, while constraints restrict the types that can be passed to the function.


function getLength<T extends string | any[]>(value:T):number{
        return value.length
}

function getLengthString<T extends string | string[]>(value:T):number{
        return value.length
}


console.log(getLength("anbcd"))
console.log(getLength([1,2,3]))
console.log(getLength(123)) // Error: Argument of type 'number' is not assignable to parameter of type 'string | any[]'.



// 62. How do you prevent null and undefined errors?
// Enable strictNullChecks, model optional values explicitly, and narrow before accessing them.

function getDisplayName(name:string | null | undefined):string{
    return name?.trim() || "Guest"
}


// 61. How do you design types for API loading, success, and error states?
// Use a discriminated union so invalid combinations are harder to represent.

type RequestState<T> = | {status:"loading"} | {status:"success", data:T} | {status:"error", error:Error}

function handleRequest<T>(state:RequestState<T>){
    switch(state.status){
        case "loading":
            console.log("Loading...")
            break;
        case "success":
            console.log("Data:", state.data)
            break;
        case "error":
            console.error("Error:", state.error.message)
            break;
    }
}


// 60. When should you avoid any?
// Avoid any in API contracts, shared models, reusable libraries, and business logic because it disables useful checks and allows unsafe operations. Prefer unknown, generics, or a specific union type.


// 59. How would you safely handle an API response whose shape is not known?
// Answer: Treat it as unknown, validate it at runtime, then use the validated type.

const raw = unknown = await response.json() // unknown type

const schema = z.object({
    id: z.number(),
    name: z.string(),
    email: z.string().email()
})

const result = schema.safeParse(raw)

if(!result.success){
    throw new Error("Invalid API response")
}

const user = result.data // user is now typed as {id:number, name:string, email:string}



// Q58. How would you keep types consistent between frontend and backend?
// Easy interview answer:

// I would use TypeScript and shared types between the frontend and backend.

// For example, I can create a common folder or shared package containing interfaces and types, and use it in both React and Node.js applications.

// This avoids defining the same types separately and reduces type mismatches.

// Example:

// shared/types.ts

export interface User {
    id: number;
    name: string;
    email: string;
}

// Backend (Node.js):

import { User } from "./shared/types";

const user: User = {
    id: 1,
    name: "John",
    email: "john@gmail.com"
};

// Frontend (React):

import { User } from "./shared/types";

const user: User = {
    id: 1,
    name: "John",
    email: "john@gmail.com"
};



// Q56. What happens if a Promise rejection is not handled?
// Easy interview answer:

// If a Promise is rejected and we don't handle it using .catch() or try...catch, it becomes an unhandled promise rejection.

// Node.js may generate an unhandledRejection event. Depending on the Node.js version and configuration, it can terminate the application.


// Q55. How do you handle errors in async/await?
// We handle errors in async/await using try-catch-finally.
// - try: Contains the code that might throw an error or reject a Promise.
// - catch: Handles the error if something goes wrong.
// - finally: Executes whether an error occurs or not.


// What is the difference between Promise, async/await, and callbacks?
// Callback: a function passed to another function to run later.
// Promise: an object representing the eventual success or failure of an asynchronous operation.
// async/await: syntax built on Promises that makes asynchronous code easier to read.