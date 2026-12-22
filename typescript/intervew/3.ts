
43. TypeScript types disappear at runtime. How do you validate an incoming API request body?

Answer: TypeScript only checks types at compile time. After compilation to JavaScript, all types are erased, so a request body from the network is just untyped data. A type annotation like req.body as User does not validate anything; it only tells the compiler to trust you. To be safe, you need a runtime validation library that checks the actual data.

Common options:

class-validator + class-transformer (decorator based, popular with NestJS)
Zod (schema first, infers the TypeScript type from the schema)
Joi, Yup, Ajv (JSON Schema)

Wrong approach (no real validation):

ts
app.post("/users", (req, res) => {
  const body = req.body as User; // compiler is happy, but body could be anything
});

Right approach with Zod:

ts
import { z } from "zod";

const UserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().positive().optional(),
});

type User = z.infer<typeof UserSchema>; // type comes from the schema

app.post("/users", (req, res) => {
  const result = UserSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({ errors: result.error.issues });
  }

  const user: User = result.data; // now safe and typed
  res.status(201).json(user);
});

One-line memory trick: Types protect you at compile time; validators protect you at runtime.

44. What is class-validator?

Answer: class-validator is a library that validates objects using decorators placed on class properties. Because classes still exist at runtime (unlike interfaces), the decorators can check real incoming data. It is usually paired with class-transformer, which converts a plain JSON object into a class instance. It is the default validation approach in NestJS.

ts
import { IsString, IsEmail, IsInt, IsOptional, Min, MinLength } from "class-validator";

export class CreateUserDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsInt()
  @Min(18)
  age?: number;
}

Using it manually:

ts
import { validate } from "class-validator";
import { plainToInstance } from "class-transformer";

const dto = plainToInstance(CreateUserDto, req.body); // plain object -> class instance
const errors = await validate(dto);

if (errors.length > 0) {
  return res.status(400).json(errors);
}

Using it in NestJS (automatic):

ts
// main.ts
app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

// controller
@Post()
create(@Body() dto: CreateUserDto) {
  // dto is already validated here
}

whitelist: true strips any properties that are not decorated, which protects against extra unwanted fields.

Important point: You must use a class, not an interface or type alias, because only classes survive compilation.

45. What is tsconfig.json?

Answer: tsconfig.json is the configuration file for the TypeScript compiler (tsc). Its presence marks the root of a TypeScript project. It tells the compiler which files to include, how strict to be, which JavaScript version to output, and where to put the result.

json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}

Key options to remember:

Option	Purpose
target	Which JavaScript version to compile to (ES5, ES2020, ...)
module	Module system for output (commonjs, esnext)
outDir / rootDir	Where compiled files go / where source files live
strict	Turns on all strict type-checking flags
esModuleInterop	Smoother imports of CommonJS modules
skipLibCheck	Skips type checking of .d.ts files (faster builds)
include / exclude	Which files are part of the project

Run tsc --init to generate a starter file.

46. What does strict mode do?

Answer: "strict": true is a single switch that enables a group of strict type-checking options. It makes TypeScript catch more bugs at compile time. It is recommended for all new projects.

The main flags it turns on:

Flag	What it catches
strictNullChecks	null and undefined are not assignable to other types
noImplicitAny	Variables and parameters must have a known type, no silent any
strictFunctionTypes	Stricter checking of function parameter types
strictBindCallApply	Type-checks bind, call, and apply
strictPropertyInitialization	Class properties must be initialized
noImplicitThis	this must have a known type
alwaysStrict	Emits "use strict" in output
useUnknownInCatchVariables	catch (e) gives unknown instead of any

Examples of what strict mode catches:

ts
// noImplicitAny
function add(a, b) {        // Error: Parameter 'a' implicitly has an 'any' type
  return a + b;
}

// strictNullChecks
let name: string = null;    // Error: 'null' is not assignable to type 'string'

function getLength(s: string | null) {
  return s.length;          // Error: 's' is possibly 'null'
}
// Fix:
function getLengthSafe(s: string | null) {
  return s?.length ?? 0;
}

// strictPropertyInitialization
class Person {
  name: string;             // Error: has no initializer and is not definitely assigned
}

One-line memory trick: Strict mode means no hidden any, no surprise null, and no uninitialized properties.

Quick Summary
Question	One-line answer
Validate request body	Use a runtime validator (Zod, class-validator); types vanish after compile
class-validator	Decorator-based runtime validation on classes
tsconfig.json	Compiler configuration file for a TypeScript project
Strict mode	One flag that enables all strict type checks (strictNullChecks, noImplicitAny, etc.)

I can add more questions on topics like Exclude, Extract, ReturnType, or generics if you want to keep going.

// 51. Write a generic API response type.
// In TypeScript, we use Generics to create a reusable API response type that can handle different types of data without writing separate interfaces.

// For example, the same response structure can be used for users, products, or orders.
// 1. Code example (TypeScript)

interface ApiResponse<T>{
    success: boolean;
    data: T;
    error?: string;
}



// Here:
// - T is a generic type.
// - success indicates whether the API request succeeded.
// - error contains the error message if the request failed.
// - data contains the actual response data.

// 2. Using it for Users

interface IUser{
    id: number;
    name: string;
    email: string;
}

const userResponse : ApiResponse<IUser> = {
    success: true,
    data: {
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com"
    }
};

// 3. Using it for Products

interface IProduct{
    id: number;
    name: string;
    price: number;
}

const productResponse : ApiResponse<IProduct> = {
    success: true,
    data: {
        id: 101,
        name: "Laptop",
        price: 999.99
    },
    error: undefined
};


//52. Write a type-safe API function.

// A type-safe API function in TypeScript ensures that the API response follows a predefined data type.

// We can achieve this using Generics. It helps us reuse the same API function for different endpoints while maintaining type safety.

//1. Code example (TypeScript)

async function fetchApi<T>(url: string): Promise<ApiResponse<T>> {
    const response = await fetch(url);
    const result = await response.json();
    
    if(!result.success){
        throw new Error("Invalid API response")
    }

    return result as ApiResponse<T>;
}

// 2. Using it for Users

const userApiResponse = await fetchApi<IUser>("https://api.example.com/users/1");
const user = userApiResponse.data; // user is now typed as IUser

// 3. Using it for Products

const productApiResponse = await fetchApi<IProduct>("https://api.example.com/products/101");
const product = productApiResponse.data; // product is now typed as IProduct


//50. Flatten a deeply nested array without using flat().
