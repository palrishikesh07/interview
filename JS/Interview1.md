# JavaScript Interview Preparation: Core Concepts and Scenario-Based Questions

These answers are written in an interview-friendly style: first explain the concept clearly, then support it with a practical example, and finish with the points an interviewer expects you to mention.

---

## 1. How does event delegation work in JavaScript? Why is it efficient?

### Interview answer

Event delegation is a technique where we attach **one event listener to a parent element** instead of attaching separate listeners to every child element.

It works because of **event bubbling**. When an event occurs on a child, the event travels upward through its parent elements. The parent listener can inspect `event.target` to identify which child triggered the event.

It is efficient because:
- We register fewer event listeners, which reduces memory and setup overhead.
- It works for elements added dynamically after the listener is registered.
- Event handling logic can be maintained in one place.

### Example

```html
<ul id="userList">
  <li data-user-id="101">Alice</li>
  <li data-user-id="102">Bob</li>
  <li data-user-id="103">Charlie</li>
</ul>
```

```javascript
const userList = document.getElementById("userList");

userList.addEventListener("click", (event) => {
  const clickedItem = event.target.closest("li");

  // Ignore clicks that did not happen inside a list item
  if (!clickedItem || !userList.contains(clickedItem)) return;

  console.log("Selected user:", clickedItem.dataset.userId);
});
```

If another `li` is appended to the list later, the same listener handles its click too.

### Follow-up: What is event bubbling?

Event bubbling is the propagation phase in which an event starts at the target element and moves upward through its ancestors.

### When should you be careful?

- Some events do not bubble in the usual way, such as `focus` and `blur`. Their bubbling alternatives are `focusin` and `focusout`.
- Use `event.target` to identify the originating element and `event.currentTarget` to identify the element holding the listener.
- Use `stopPropagation()` only when you genuinely need to stop propagation; overusing it can make event flows difficult to debug.

**One-line summary:** Event delegation uses event bubbling to handle events for many child elements through a single parent listener.

---

## 2. Difference between `let`, `const`, and `var`. Explain hoisting and the Temporal Dead Zone.

### Interview answer

`var`, `let`, and `const` are used to declare variables, but they differ in scope, redeclaration, reassignment, and initialization behavior.

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Scope | Function scope | Block scope | Block scope |
| Redeclaration in same scope | Allowed | Not allowed | Not allowed |
| Reassignment | Allowed | Allowed | Not allowed |
| Hoisted | Yes; initialized to `undefined` | Yes; uninitialized until declaration | Yes; uninitialized until declaration |
| Temporal Dead Zone | No | Yes | Yes |
| Must initialize at declaration | No | No | Yes |

### Examples

```javascript
// var is function-scoped
function exampleVar() {
  if (true) {
    var message = "Hello";
  }

  console.log(message); // "Hello"
}

// let is block-scoped
function exampleLet() {
  if (true) {
    let message = "Hello";
  }

  // console.log(message); // ReferenceError
}

// const prevents reassignment
const user = { name: "Alex" };
user.name = "Sam"; // Allowed: object property is being changed

// user = {}; // TypeError: cannot reassign the const binding
```

### What is hoisting?

Hoisting describes how JavaScript creates bindings for declarations before executing code in a scope. It does **not** mean that the source code is physically moved.

```javascript
console.log(a); // undefined
var a = 10;
```

The `var` binding exists when the scope is prepared and is initialized to `undefined`. The assignment to `10` happens when execution reaches that line.

With `let` and `const`:

```javascript
// console.log(count); // ReferenceError
let count = 10;
```

The binding is created when the scope is prepared, but it cannot be accessed before its declaration is evaluated.

### What is the Temporal Dead Zone (TDZ)?

The TDZ is the period from entering a scope until the `let` or `const` declaration is initialized. Accessing the binding during this period throws a `ReferenceError`.

```javascript
{
  // TDZ for score starts here
  // console.log(score); // ReferenceError

  let score = 90; // TDZ ends for score
  console.log(score); // 90
}
```

### Interview recommendation

Use `const` by default. Use `let` when reassignment is required. Avoid `var` in modern JavaScript because its function-scoping and redeclaration behavior can lead to bugs.

**One-line summary:** `var` is function-scoped and initialized to `undefined`; `let` and `const` are block-scoped and inaccessible during their TDZ.

---

## 3. Explain the JavaScript event loop: Call Stack, Web APIs, Callback Queue, and Microtask Queue.

### Interview answer

JavaScript executes synchronous code on a **single call stack** in each JavaScript execution thread. The event loop coordinates when asynchronous callbacks can run after the current stack is clear.

The important parts are:

1. **Call Stack:** Executes synchronous JavaScript functions. A function call is pushed onto the stack and removed when it returns.
2. **Web APIs / Runtime APIs:** Browser-provided capabilities such as timers, DOM events, and network operations. In Node.js, the runtime provides corresponding APIs through Node and libuv.
3. **Task Queue (often called Callback or Macrotask Queue):** Holds callbacks for tasks such as timer callbacks and many event callbacks once they are ready.
4. **Microtask Queue:** Holds promise reactions (`.then`, `.catch`, `.finally`) and `queueMicrotask()` callbacks. Mutation observer callbacks are also scheduled as microtasks in browsers.
5. **Event Loop:** When the current JavaScript stack is empty, it coordinates running queued work. After a task, the runtime drains the microtask queue before moving to the next task, subject to the host environment's scheduling rules.

### Example: Predict the output

```javascript
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");
```

**Output:**

```text
A
D
C
B
```

**Why?**

- `A` runs synchronously.
- `setTimeout` registers a timer; its callback becomes eligible as a task later.
- The promise callback is queued as a microtask.
- `D` runs synchronously.
- Once the stack is empty, microtasks are processed before the next task, so `C` runs.
- Then the timer callback runs, so `B` is printed.

### A slightly deeper example

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");

  Promise.resolve().then(() => {
    console.log("Promise inside timer");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 1");
});

queueMicrotask(() => {
  console.log("Microtask 2");
});

console.log("End");
```

Typical browser output:

```text
Start
End
Promise 1
Microtask 2
Timer
Promise inside timer
```

The promise callback created inside the timer is queued when the timer callback runs. It is processed at the microtask checkpoint after that task.

### Important interview clarification

`setTimeout(fn, 0)` does not mean “run immediately.” It means the callback can run after the timer threshold has passed and the runtime gets an opportunity to process the task.

Also, long-running synchronous JavaScript blocks the main thread. The browser cannot process user input, paint updates, or run other JavaScript on that thread until the work yields.

**One-line summary:** Synchronous code runs first; when the stack is clear, microtasks are drained before the event loop proceeds to another task.

---

## 4. How does `===` differ from `==`? Explain type coercion with examples.

### Interview answer

`==` is the **loose equality** operator. It may convert the operands to compatible types before comparing them.

`===` is the **strict equality** operator. It does not perform type coercion: values of different types are not equal.

### Examples

```javascript
console.log(5 == "5");  // true
console.log(5 === "5"); // false

console.log(0 == false);  // true
console.log(0 === false); // false

console.log(null == undefined);  // true (special loose-equality rule)
console.log(null === undefined); // false
```

### What is type coercion?

Type coercion is JavaScript's conversion of a value from one type to another. It can happen implicitly during operations such as loose equality or explicitly using functions such as `Number()` and `String()`.

```javascript
console.log("5" + 2); // "52" - string concatenation
console.log("5" - 2); // 3    - numeric conversion
console.log(Number("5")); // 5 - explicit conversion
```

### A common tricky example

```javascript
console.log([] == false); // true
console.log([] === false); // false
```

Loose equality applies a series of conversion rules. An empty array is converted to a primitive value (an empty string), and the comparison eventually becomes equivalent to `0 == 0`.

### Best practice

Prefer `===` and `!==` because they make comparisons more predictable. Use `== null` only when you intentionally want to match both `null` and `undefined`.

```javascript
const value = null;

if (value == null) {
  // Matches null or undefined intentionally
}
```

**One-line summary:** `===` compares without type coercion; `==` may convert types according to JavaScript's equality rules.

---

## 5. What is a Closure? Give a real-world use case.

### Interview answer

A closure is created when a function retains access to variables from its **lexical scope**, even after the outer function has finished executing.

In simple terms, an inner function can remember and use variables from the function in which it was created.

### Example: Private counter

```javascript
function createCounter() {
  let count = 0;

  return function increment() {
    count += 1;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

`createCounter()` has finished executing, but the returned `increment` function still has access to `count`. The variable remains reachable because the closure uses it.

### Real-world use case: Debouncing a search input

A debounce function remembers a timer ID between calls. Each new call clears the previous timer, so the search runs only after the user stops typing for the configured delay.

```javascript
function debounce(callback, delay) {
  let timerId;

  return function (...args) {
    clearTimeout(timerId);

    timerId = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}

const searchUsers = debounce((query) => {
  console.log("Calling API for:", query);
}, 400);

// Imagine these are triggered by quick keystrokes:
searchUsers("j");
searchUsers("ja");
searchUsers("jav");
searchUsers("java");

// After the user pauses, only "java" is sent.
```

### Where else are closures useful?

- Maintaining private state.
- Function factories and callbacks.
- Event handlers that need access to surrounding data.
- Memoization and debouncing/throttling.
- Module patterns.

### Interview caution

Closures retain references to variables, not frozen snapshots of their values. If a closure keeps a large object reachable unnecessarily, that object may remain in memory longer than needed.

**One-line summary:** A closure lets a function remember and access its lexical environment after the outer function has returned.

---

## 6. Explain `async/await` vs Promises. How does the event loop handle them?

### Interview answer

A Promise represents the eventual success or failure of an asynchronous operation. It can be in one of three states: **pending, fulfilled, or rejected**.

`async/await` is syntax built on top of Promises. It makes promise-based code easier to read and write, especially when several asynchronous operations depend on each other.

### Promise syntax

```javascript
function getUser() {
  return fetch("/api/user")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }

      return response.json();
    })
    .then((user) => {
      console.log(user);
      return user;
    })
    .catch((error) => {
      console.error(error);
    });
}
```

### Async/await syntax

```javascript
async function getUser() {
  try {
    const response = await fetch("/api/user");

    if (!response.ok) {
      throw new Error("Failed to fetch user");
    }

    const user = await response.json();
    console.log(user);

    return user;
  } catch (error) {
    console.error(error);
  }
}
```

### Key differences

| Promises (`then/catch`) | `async/await` |
|---|---|
| Uses `.then()` and `.catch()` chaining | Uses `await` inside an `async` function |
| Can be useful for composing promise chains | Often easier to read for sequential steps |
| Rejections are handled with `.catch()` | Rejections can be handled with `try/catch` |
| Callbacks passed to `.then()` run as microtasks | Code after an `await` resumes through promise-job/microtask scheduling |

### How does the event loop handle `await`?

When JavaScript reaches an `await` expression, the async function pauses and returns control to its caller. The rest of the async function is scheduled to resume when the awaited promise settles. Its continuation runs as a microtask.

```javascript
console.log("1");

async function showData() {
  console.log("2");

  await Promise.resolve();

  console.log("3");
}

showData();

console.log("4");
```

**Output:**

```text
1
2
4
3
```

`1`, `2`, and `4` run synchronously. The continuation after `await` runs later as a microtask, printing `3`.

### Sequential vs parallel execution

Use sequential `await` when the next operation depends on the previous result:

```javascript
const user = await getUser();
const orders = await getOrders(user.id);
```

Use `Promise.all()` when independent operations can run concurrently:

```javascript
const [user, products] = await Promise.all([
  getUser(),
  getProducts()
]);
```

`Promise.all()` rejects as soon as one of its input promises rejects. If you need every result regardless of individual failures, consider `Promise.allSettled()`.

### Interview caution

`async` functions always return a Promise. `await` does not make CPU-heavy JavaScript run in the background; it pauses the async function while waiting for a promise. CPU-intensive work still blocks the thread unless moved to a worker or otherwise broken into smaller tasks.

**One-line summary:** Promises represent asynchronous results; `async/await` provides cleaner syntax for working with those promises, and continuations resume through the microtask queue.

---

## 7. Deep copy vs Shallow copy in JavaScript objects and arrays.

### Interview answer

A **shallow copy** creates a new outer object or array, but nested objects are still shared by reference.

A **deep copy** creates independent copies of nested data as well, so changes to the copied nested objects do not affect the original.

### Shallow copy example

```javascript
const original = {
  name: "Alex",
  address: {
    city: "Bangalore"
  }
};

const shallowCopy = { ...original };

shallowCopy.name = "Sam";
shallowCopy.address.city = "Mysore";

console.log(original.name); // "Alex"
console.log(original.address.city); // "Mysore" - nested object is shared
```

The spread operator copies only one level.

Other common shallow-copy methods include:

```javascript
const objectCopy = Object.assign({}, original);
const arrayCopy = [...someArray];
const arrayCopy2 = someArray.slice();
```

### Deep copy with `structuredClone()`

For supported values, `structuredClone()` is a convenient built-in deep-copy option in modern browsers and Node.js versions that support it.

```javascript
const original = {
  name: "Alex",
  address: {
    city: "Bangalore"
  },
  skills: ["JavaScript", "React"]
};

const deepCopy = structuredClone(original);

deepCopy.address.city = "Mysore";
deepCopy.skills.push("Node.js");

console.log(original.address.city); // "Bangalore"
console.log(original.skills); // ["JavaScript", "React"]
```

### What about JSON stringify/parse?

```javascript
const copy = JSON.parse(JSON.stringify(original));
```

This can work for simple JSON-compatible data, but it has limitations. It does not preserve values such as `Date`, `Map`, `Set`, `undefined`, functions, symbols, or circular references correctly. For example, functions and `undefined` properties are omitted, and dates become strings.

### Interview comparison

| Shallow copy | Deep copy |
|---|---|
| Copies only the first level | Copies nested structures too |
| Nested references are shared | Nested data is independent |
| Usually faster and less memory-intensive | Can take more time and memory |
| Spread, `slice`, `Object.assign` | `structuredClone()` for supported data |

**One-line summary:** A shallow copy duplicates the outer container; a deep copy duplicates nested data so the copied structure is independent.

---

## 8. Difference between nullish coalescing (`??`) and logical OR (`||`).

### Interview answer

Both operators provide a fallback value, but they treat falsy values differently.

- `||` uses the right-hand value when the left-hand value is **falsy**.
- `??` uses the right-hand value only when the left-hand value is `null` or `undefined`.

### Example

```javascript
const count = 0;

console.log(count || 10); // 10
console.log(count ?? 10); // 0
```

With `||`, zero is falsy, so the fallback is used. With `??`, zero is a valid value, so it is preserved.

### More examples

```javascript
console.log("" || "Default"); // "Default"
console.log("" ?? "Default"); // ""

console.log(false || true); // true
console.log(false ?? true); // false

console.log(null ?? "Default"); // "Default"
console.log(undefined ?? "Default"); // "Default"
```

### Practical use case

Suppose an API or user setting allows a timeout of `0` to mean “disable the timeout”:

```javascript
const timeout = userConfig.timeout ?? 5000;
```

This preserves `0`, while still applying the default for `null` or `undefined`.

### Syntax note

JavaScript does not allow `??` to be mixed directly with `&&` or `||` without parentheses. Add parentheses to make the intended logic explicit.

```javascript
const result = (value || fallback) ?? anotherFallback;
```

**One-line summary:** Use `??` when only `null` and `undefined` should trigger a default; use `||` when every falsy value should trigger it.

---

## 9. Explain WeakMap and WeakSet with use cases.

### Interview answer

`WeakMap` and `WeakSet` are collections that hold **weak references to object keys or values**, respectively. This means they do not keep an object alive solely because it is present in the collection. If there are no other strong references to the object, it can be garbage-collected.

### WeakMap

A `WeakMap` stores key-value pairs, where keys must be objects (or non-registered symbols in environments supporting that specification).

```javascript
const privateData = new WeakMap();

class User {
  constructor(name, token) {
    this.name = name;

    privateData.set(this, { token });
  }

  getToken() {
    return privateData.get(this).token;
  }
}

const user = new User("Alex", "secret-token");

console.log(user.name);      // "Alex"
console.log(user.getToken()); // "secret-token"
```

The metadata is associated with the `user` object without adding it as a normal enumerable property.

### WeakSet

A `WeakSet` stores objects only. It is useful when you want to track whether an object has been seen or processed without keeping it alive just because it is in the set.

```javascript
const processedMessages = new WeakSet();

function processMessage(message) {
  if (processedMessages.has(message)) {
    console.log("Already processed");
    return;
  }

  processedMessages.add(message);
  console.log("Processing:", message.text);
}

const message = { text: "Hello" };

processMessage(message); // Processing: Hello
processMessage(message); // Already processed
```

### WeakMap vs WeakSet

| WeakMap | WeakSet |
|---|---|
| Stores key-value pairs | Stores objects only |
| Keys are objects (and supported non-registered symbols) | Values are objects |
| Useful for metadata associated with objects | Useful for tracking object membership |
| `set`, `get`, `has`, `delete` | `add`, `has`, `delete` |

### Important limitations

- Weak collections are not enumerable: there is no `keys()`, `values()`, `entries()`, or `forEach()`.
- They do not expose a `size` property.
- Garbage collection is nondeterministic, so you cannot reliably predict when an entry will disappear.

**One-line summary:** Use `WeakMap` for object-associated metadata and `WeakSet` for tracking objects, especially when you do not want the collection itself to keep those objects alive.

---

## 10. Scenario: A real-time chat application receives many messages simultaneously. How would you update the DOM efficiently without blocking the main thread?

### Interview answer

I would avoid updating the DOM separately for every incoming message. Instead, I would **buffer incoming messages, batch UI updates, render only what is needed, and keep expensive work off the main thread where appropriate**.

My approach would be:

1. **Receive messages efficiently:** Handle incoming messages through WebSocket or another real-time transport. Validate and normalize the payload.
2. **Batch updates:** Push messages into an in-memory queue and schedule one UI update for a group of messages, rather than triggering a DOM update for each message.
3. **Use the framework efficiently:** In React, update state with a batch of messages and render stable components with unique keys. Avoid unnecessary re-renders by keeping state localized and using memoization where it is useful.
4. **Virtualize long conversations:** Render only the visible messages using a list virtualization technique. This avoids creating thousands of DOM nodes.
5. **Avoid blocking work:** Keep rendering work small. Move CPU-heavy processing, such as expensive parsing or transformations, to a Web Worker where possible.
6. **Preserve user experience:** If the user is reading older messages, do not force-scroll to the bottom for every incoming message. Show a “new messages” indicator instead.
7. **Handle bursts and backpressure:** Monitor queue size, process messages in controlled batches, and avoid unbounded buffering. Persist or acknowledge messages according to the application's delivery requirements.

### Vanilla JavaScript example: batch DOM updates

This example buffers messages and flushes them in one animation-frame callback. A `DocumentFragment` lets us build a group of nodes before appending them to the live DOM.

```html
<ul id="chatMessages"></ul>
```

```javascript
const chatList = document.getElementById("chatMessages");

const pendingMessages = [];
let renderScheduled = false;

function receiveMessage(message) {
  pendingMessages.push(message);

  if (!renderScheduled) {
    renderScheduled = true;
    requestAnimationFrame(renderMessages);
  }
}

function renderMessages() {
  const fragment = document.createDocumentFragment();

  // Process a bounded batch so one frame does not do unlimited work.
  const batch = pendingMessages.splice(0, 100);

  for (const message of batch) {
    const item = document.createElement("li");
    item.textContent = `${message.sender}: ${message.text}`;
    fragment.appendChild(item);
  }

  chatList.appendChild(fragment);
  renderScheduled = false;

  // Schedule another frame if messages arrived faster than we rendered.
  if (pendingMessages.length > 0) {
    renderScheduled = true;
    requestAnimationFrame(renderMessages);
  }
}

// Simulate incoming messages
receiveMessage({ sender: "Alice", text: "Hello" });
receiveMessage({ sender: "Bob", text: "Hi" });
receiveMessage({ sender: "Charlie", text: "How are you?" });
```

### React example: batch state updates

```jsx
import { useEffect, useState } from "react";

function Chat({ socket }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const handleMessage = (event) => {
      const message = JSON.parse(event.data);

      setMessages((previousMessages) => [
        ...previousMessages,
        message
      ]);
    };

    socket.addEventListener("message", handleMessage);

    return () => {
      socket.removeEventListener("message", handleMessage);
    };
  }, [socket]);

  return (
    <ul>
      {messages.map((message) => (
        <li key={message.id}>
          <strong>{message.sender}:</strong> {message.text}
        </li>
      ))}
    </ul>
  );
}
```

This React example is intentionally simple. React can batch updates, but calling `setMessages` for every message can still cause repeated work depending on how updates are scheduled and how the component tree is structured. For high-volume traffic, explicitly buffer messages and append a batch at a controlled cadence. Use a virtualization library for long lists.

### What would you say about Web Workers?

A Web Worker runs JavaScript on a background thread and communicates with the main thread using messages. It is useful for CPU-heavy tasks such as parsing, filtering, or transforming large message payloads. It cannot directly manipulate the DOM, so the main thread still performs the actual DOM update.

### Strong closing answer

“My main goal would be to keep the main thread responsive. I would batch incoming messages, minimize DOM mutations, use list virtualization for long chat histories, and move CPU-intensive processing to Web Workers. In React, I would also keep component state localized, use stable keys, and avoid unnecessary re-renders. I would measure performance with browser profiling tools and tune the batch size based on real traffic.”

---

# Quick Revision: Important Interview Points

| Topic | Remember this |
|---|---|
| Event delegation | One parent listener + event bubbling |
| `let`, `const`, `var` | Scope, redeclaration, reassignment, TDZ |
| Event loop | Call stack, tasks, microtasks; microtasks drain before the next task |
| `==` vs `===` | Loose equality may coerce; strict equality does not |
| Closure | Function retains access to its lexical environment |
| Promise vs async/await | Same promise model; different syntax |
| Shallow vs deep copy | Nested references shared vs independently copied |
| `??` vs `||` | Nullish-only fallback vs falsy fallback |
| WeakMap / WeakSet | Weakly held object keys / object values; not enumerable |
| Real-time UI | Batch updates, virtualize, keep main thread free |

## Common follow-up questions to practise

1. What is the difference between `event.target` and `event.currentTarget`?
2. Does `setTimeout(fn, 0)` execute immediately?
3. Can we use `await` outside an async function?
4. Does `const` make an object immutable?
5. What is the difference between `Promise.all()` and `Promise.allSettled()`?
6. Why can closures sometimes cause memory leaks?
7. Why is `JSON.parse(JSON.stringify(value))` not a reliable general-purpose deep clone?
8. Can a Web Worker access or update the DOM?
9. What is the difference between debouncing and throttling?
10. How would you profile and identify unnecessary React re-renders?

## Interview answering technique

For each question, follow this structure:

1. **Definition:** Explain the concept in one or two sentences.
2. **How it works:** Describe the key mechanism.
3. **Example:** Give a small code example.
4. **Use case or trade-off:** Explain when you would use it and any limitation.

Avoid memorizing every sentence. Understand the example well enough to explain what each line does and predict its output.
