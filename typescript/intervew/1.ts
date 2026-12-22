//14. What is an enum? What is an alternative?
// An enum (Enumeration) in TypeScript is used to define a group of named constants.

// It helps us avoid hardcoding values throughout the application and makes code more readable

// 1. Example of Enum
// enum Status {
//     Pending,
//     Success,
//     Failed
// }

// let orderStatus: Status = Status.Success;

// console.log(orderStatus); // 1


// By default, numeric enums start from 0.

// We can also use string enums:
// We can also use string enums:
// enum Status {
//     Pending = "PENDING",
//     Success = "SUCCESS",
//     Failed = "FAILED"
// }

// let orderStatus: Status = Status.Success;

// console.log(orderStatus); // SUCCESS



// 2. What is the alternative to Enum?
// We can use const object with as const.
// const Status = {
//     Pending: "PENDING",
//     Success: "SUCCESS",
//     Failed: "FAILED"
// } as const;

// type StatusType = typeof Status[keyof typeof Status];

// let orderStatus: StatusType = Status.Success;

// console.log(orderStatus); // SUCCESS


// Here:
// - as const makes the values readonly literals.
// - typeof gets the object's type.
// - keyof gets all object keys.
// - StatusType creates a union of all possible values.




// 15. What is type assertion?
// Type assertion in TypeScript allows us to tell the compiler to treat a value as a specific type, overriding its inferred type.

// 1. Example of Type Assertion
// let value: unknown = "Hello, TypeScript!";
// let str: string = value as string; // Asserting that value is a string

// 2. Alternative syntax (angle-bracket syntax)
// let str2: string = <string>value; // Asserting that value is a string


// 16. What is type narrowing?
// Type narrowing means converting a broad type into a more specific type by checking its actual value./

// TypeScript uses conditions like typeof, instanceof, and in to understand which type a variable currently has.


// 1. Simple example using typeof
// function printValue(value: string | number) {

//     if (typeof value === "string") {
//         console.log(value.toUpperCase());
//     } else {
//         console.log(value.toFixed(2));
//     }

// }

// printValue("hello"); // HELLO
// printValue(100);     // 100.00


// Explanation:
// - Initially, value can be a string or number.
// - Inside the if block, TypeScript understands it is a string.
// - Inside the else block, TypeScript understands it is a number.
// This process is called Type Narrowing.
// 2. Example using instanceof
// Useful when working with classes and objects.
// function printDate(value: Date | string) {

//     if (value instanceof Date) {
//         console.log(value.getFullYear());
//     } else {
//         console.log(value.toUpperCase());
//     }

// }


// 3. Example using Array.isArray()
// function processData(value: string | string[]) {

//     if (Array.isArray(value)) {
//         console.log(value.length);
//     } else {
//         console.log(value.toUpperCase());
//     }

// }


// 4. Common Type Narrowing techniques
// Technique	Purpose
// typeof	Check primitive types
// instanceof	Check class instances
// in	Check object properties
// Array.isArray()	Check whether value is an array
// Truthiness check	Check null, undefined, false, etc.
// Type predicates	Create custom type guards


// 17. What are type guards?

// Type Guards are conditions or functions that help TypeScript identify the actual type of a variable at runtime.

// They are used to narrow down a variable from a broader type to a more specific type.

// Common examples are typeof, instanceof, in, and Array.isArray().



// 1. Example using typeof
// function printValue(value: string | number) {

//     if (typeof value === "string") {
//         console.log(value.toUpperCase());
//     } else {
//         console.log(value.toFixed(2));
//     }

// }

// printValue("hello"); // HELLO
// printValue(100);     // 100.00


// Here, typeof checks whether the value is a string or number.
// 2. Example using instanceof
// function getDate(value: Date | string) {

//     if (value instanceof Date) {
//         console.log(value.getFullYear());
//     } else {
//         console.log(value.toUpperCase());
//     }

// }


// Useful for checking class instances.
// 3. Example using Array.isArray()
// function processData(value: string | string[]) {

//     if (Array.isArray(value)) {
//         console.log(value.length);
//     } else {
//         console.log(value.toUpperCase());
//     }

// }


// 4. Custom Type Guard (Important for interviews)
// We can create our own type guard using the is keyword.
// interface User {
//     name: string;
//     email: string;
// }

// function isUser(value: any): value is User {
//     return (
//         typeof value === "object" &&
//         value !== null &&
//         "name" in value &&
//         "email" in value
//     );
// }

// const data = {
//     name: "John",
//     email: "john@gmail.com"
// };

// if (isUser(data)) {
//     console.log(data.name);
// }


// Here:
// - value is User tells TypeScript that the function checks whether the value matches the User type.
// - If it returns true, TypeScript treats the value as a User.



// 5. Common Type Guards
// Type Guard	Purpose
// typeof	Check primitive types
// instanceof	Check object/class instances
// in	Check object properties
// Array.isArray()	Check arrays
// is	Create custom type guards




// Follow-up interview questions
// Q1. What is the difference between Type Guard and Type Narrowing?
// - Type Guard: A condition or function used to check a type.
// - Type Narrowing: The process of reducing a broad type to a specific type.
// Q2. Why do we use custom type guards?

// To handle complex objects and create reusable type-checking logic.

// Q3. Can we use Type Guards with API responses?

// Yes. We can use custom type guards to check API response structures, although schema validation libraries like Zod are often better for complete runtime validation.

// Easy trick to remember:
// - Type Guard = Checks the type.
// - Type Narrowing = Makes the type more specific.



// What is a discriminated union?

// A Discriminated Union is a TypeScript feature where multiple types share a common property (usually called type or kind) to identify which type of object we are working with.

// We use it to handle different object types safely using switch or if-else.


interface Success {
    status: "success";
    data: string;
}

interface Error {
    status: "error";
    message: string;
}

type ApiResponse = Success | Error;

function handleResponse(response: ApiResponse) {

    switch (response.status) {

        case "success":
            console.log(response.data);
            break;

        case "error":
            console.log(response.message);
            break;
    }
}


Explanation:
- ApiResponse can be either Success or Error.
- Both interfaces have a common property called status.
- If status is "success", TypeScript knows data exists.
- If status is "error", TypeScript knows message exists.
Here, status is called the discriminant property.




// 2. Real-world example (Payment System)


type Payment =
    | { type: "UPI"; upiId: string }
    | { type: "CARD"; cardNumber: string }
    | { type: "CASH"; amount: number };

function processPayment(payment: Payment) {

    switch (payment.type) {

        case "UPI":
            console.log(payment.upiId);
            break;

        case "CARD":
            console.log(payment.cardNumber);
            break;

        case "CASH":
            console.log(payment.amount);
            break;
    }
}



// Here, based on payment.type, TypeScript automatically identifies which properties are available.
// 3. Why do we use Discriminated Unions?
// - Improves type safety.
// - Avoids unnecessary type assertions.
// - Makes conditional logic easier.
// - Helps prevent accessing properties that don't exist on a particular type.
// Follow-up interview questions
// Q1. What is a discriminant property?

// A common property with literal values that helps TypeScript identify the specific type.

// Q2. Can we use discriminated unions with switch statements?

// Yes. Switch statements are commonly used to narrow down the type.

// Q3. What is the difference between a Union and a Discriminated Union?
// Union	Discriminated Union
// Combines multiple types	Combines multiple types with a common identifier
// May need additional checks	Uses a common property to identify the type


// Real-world use: API states, payment status, form submission states, and Redux action payloads.

// Easy trick to remember:

// Common property + Different literal values + Type narrowing = Discriminated Union.


// 19. How do you handle an impossible case with never?
// In TypeScript, never represents a value that should never occur.

// We commonly use it in switch statements to handle impossible cases and ensure that all possible types are covered.

// This is called Exhaustive Checking.


// This is called Exhaustive Checking.
// 1. Simple example
// type Status = "success" | "failed";

// function handleStatus(status: Status) {

//     switch (status) {

//         case "success":
//             console.log("Request successful");
//             break;

//         case "failed":
//             console.log("Request failed");
//             break;

//         default:
//             const check: never = status;
//             return check;
//     }
// }


// Explanation:
// - Status can only be "success" or "failed".
// - We handle both cases.
// - The default case should never execute.
// - never ensures that TypeScript catches any missing case when a new status is added.


2. Real-world example (API response)


type ApiResponse =
    | { status: "success"; data: string }
    | { status: "error"; message: string }
    | { status: "loading" };

function handleResponse(response: ApiResponse) {

    switch (response.status) {

        case "success":
            console.log(response.data);
            break;

        case "error":
            console.log(response.message);
            break;

        case "loading":
            console.log("Loading...");
            break;

        default:
            const check: never = response;
            return check;
    }
}



Now imagine we add a new status:
| { status: "pending" }


If we forget to handle "pending" in the switch statement, TypeScript gives a compile-time error at:
const check: never = response;


This helps us identify missing cases.


3. Where else is never used?
Example: Function that never returns
function throwError(message: string): never {
    throw new Error(message);
}


This function throws an error and never returns normally.


Follow-up interview questions
Q1. What is the difference between void and never?
void	never
Function returns no meaningful value	Function never completes normally
Can finish execution	Throws an error or runs forever
Example: logging function	Example: throw error
Q2. Why do we use never in switch statements?

To ensure all possible cases are handled and catch missing cases during compilation.

Q3. Is never assignable to other types?

Yes. never is assignable to every type, but no normal value can be assigned to never.