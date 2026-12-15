# Senior Software Engineer / Tech Lead Interview Preparation

## 24 questions --- from fundamentals to advanced system design

**Target profile:** Senior Software Engineer / Tech Lead\
**Primary stack:** JavaScript, TypeScript, Node.js, Express.js, React,
databases, AWS and distributed systems\
**How to use this guide:** Learn the short answer first, then understand
the deeper explanation and code. For experience-based questions, use the
STAR structure and replace placeholders with facts you can verify. Do
not claim metrics, incidents, or ownership that you cannot substantiate.

------------------------------------------------------------------------

## Contents and learning order

  -----------------------------------------------------------------------
  Level                               Questions
  ----------------------------------- -----------------------------------
  Foundation                          9\. `forEach` vs `map`; 10. Event
                                      propagation vs bubbling; 11. Stream
                                      events; 21. Closures

  Core JavaScript / Node.js           13\. Event loop; 14. `nextTick` vs
                                      Promise microtasks vs
                                      `setImmediate`; 22. Async error
                                      handling; 23. CPU-bound concurrency

  Coding and algorithms               20\. Move zeroes; 4. Minimum
                                      servers with binary search

  Backend / data                      18\. Indexes; 17. N+1; 19.
                                      Deadlocks; 16. Idempotent payments;
                                      5/8. Scalable Node.js service; 15.
                                      Event-driven architecture

  Senior ownership and experience     1\. Production readiness; 2.
                                      Significant technical ownership; 3.
                                      Database performance; 6.
                                      Distributed-systems problem; 7.
                                      Influencing engineers; 12. Complex
                                      frontend problem
  -----------------------------------------------------------------------

**Duplicates merged:** Question 8 repeats Question 5, and Question 24
repeats Question 11. They are answered once in full.

------------------------------------------------------------------------

# Part 1 --- JavaScript and browser fundamentals

## 9. `forEach()` vs `map()`

### Short interview answer

`forEach()` is used when I want to perform an operation for every
element and do not need a new array. `map()` transforms every element
and returns a new array containing the transformed values. I use `map()`
for data transformation and `forEach()` for side effects such as logging
or calling an external function.

### Explanation

  -----------------------------------------------------------------------
  Point                   `forEach()`             `map()`
  ----------------------- ----------------------- -----------------------
  Purpose                 Perform an operation    Transform data

  Return value            `undefined`             New array

  Original array          Not changed             Not changed
                          automatically           automatically

  Chaining                Not useful for value    Supports chaining
                          transformations         

  Typical use             Logging, side effects   UI view models,
                                                  formatting
  -----------------------------------------------------------------------

### Code

``` javascript
const prices = [100, 200, 300];

// forEach: perform an action
prices.forEach((price) => {
  console.log(price);
});

// map: create a transformed array
const pricesWithTax = prices.map((price) => price * 1.18);

console.log(pricesWithTax); // [118, 236, 354]
```

A common mistake is expecting `forEach()` to return an array:

``` javascript
const result = prices.forEach((price) => price * 2);
console.log(result); // undefined
```

### Asynchronous trap

`forEach()` does not wait for promises returned by an async callback.

``` javascript
// This does not wait for all requests.
users.forEach(async (user) => {
  await saveUser(user);
});

// Sequential execution
for (const user of users) {
  await saveUser(user);
}

// Parallel execution
await Promise.all(users.map((user) => saveUser(user)));
```

Use `Promise.all()` only when parallel execution is safe and the number
of operations is controlled. For very large collections, use a
concurrency limiter rather than starting every request at once.

### Complexity

Both methods visit every element: **O(n)** time. `map()` also allocates
a new array of size n, so its additional space is **O(n)**. `forEach()`
generally uses **O(1)** additional space, excluding callback behavior.

### Follow-up questions

1.  Can we break from `forEach()`? No. Use `for...of`, `for`, or another
    control-flow construct.
2.  Does `map()` mutate the original array? No, not by itself. The
    callback can still mutate objects inside it.
3.  When would you use `Promise.all()` with `map()`? When independent
    async tasks can safely run concurrently.
4.  What is the difference between `map()`, `filter()`, and `reduce()`?
    Transform, select, and accumulate respectively.

**Memory hook:** `forEach = do`; `map = make a new mapped array`.

------------------------------------------------------------------------

## 10. Differentiate event propagation and event bubbling

### Short interview answer

Event propagation is the complete journey of an event through the DOM.
It has three phases: capturing, target, and bubbling. Event bubbling is
specifically the phase in which an event moves from the target element
upward through its ancestors.

### The three phases

1.  **Capturing:** From the document/root down toward the target.
2.  **Target:** The event reaches the element where it originated.
3.  **Bubbling:** The event travels from the target back up through its
    ancestors.

``` text
Document
   |
   | Capturing: downward
   v
Parent
   |
   v
Button  <-- target
   |
   ^ Bubbling: upward
   |
Parent
   ^
Document
```

### Code example

``` html
<div id="parent">
  <button id="child">Click me</button>
</div>

<script>
  const parent = document.getElementById("parent");
  const child = document.getElementById("child");

  parent.addEventListener("click", () => {
    console.log("Parent capturing");
  }, true);

  child.addEventListener("click", () => {
    console.log("Button target");
  });

  parent.addEventListener("click", () => {
    console.log("Parent bubbling");
  });
</script>
```

Clicking the button logs the capturing handler first, then the target
handler, then the bubbling handler.

### Important methods

-   `event.stopPropagation()` stops the event from continuing through
    the propagation path.
-   `event.stopImmediatePropagation()` also prevents later listeners on
    the same element from running.
-   `event.preventDefault()` prevents the browser's default action; it
    does **not** stop propagation.

### Real-world use: event delegation

Instead of adding a click listener to every list item, add one listener
to the parent and inspect `event.target`. This can reduce listeners and
work well with dynamically added children.

``` javascript
document.querySelector("#list").addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (!item) return;

  console.log("Selected:", item.dataset.id);
});
```

### Follow-up questions

1.  Does every event bubble? No. Some events, such as `focus` and
    `blur`, do not bubble in the traditional way. `focusin` and
    `focusout` do.
2.  What is event delegation? Handling child events through a shared
    ancestor listener.
3.  Difference between `preventDefault()` and `stopPropagation()`? One
    prevents a default browser behavior; the other stops propagation.

**Memory hook:** Propagation is the whole journey; bubbling is the
upward part.

------------------------------------------------------------------------

## 11 and 24. What events are fired on a Node.js stream?

### Short interview answer

Node.js streams are EventEmitters. The exact events depend on the stream
type. For a readable stream, important events include `data`, `end`,
`error`, `close`, and `readable`. For a writable stream, important
events include `drain`, `finish`, `error`, and `close`.

### Readable stream events

  -----------------------------------------------------------------------
  Event                               Meaning
  ----------------------------------- -----------------------------------
  `data`                              A chunk is available in flowing
                                      mode

  `end`                               No more data is available; all
                                      readable data has been consumed

  `readable`                          Data can be read using `read()`

  `error`                             An error occurred

  `close`                             The underlying resource has closed;
                                      not every stream emits it
  -----------------------------------------------------------------------

### Writable stream events

  -----------------------------------------------------------------------
  Event                               Meaning
  ----------------------------------- -----------------------------------
  `drain`                             It is safe to resume writing after
                                      the internal buffer was full

  `finish`                            `end()` was called and all data was
                                      flushed to the underlying system

  `error`                             An error occurred

  `close`                             The underlying resource has closed
  -----------------------------------------------------------------------

### Duplex and Transform streams

-   **Duplex:** Both readable and writable, for example a TCP socket.
-   **Transform:** A duplex stream that transforms data, for example
    gzip compression.

A Transform stream can emit readable-side events such as `data` and
`end`, and writable-side events such as `drain` and `finish`.

### Code: readable stream

``` javascript
const fs = require("node:fs");

const stream = fs.createReadStream("large-file.txt", {
  encoding: "utf8"
});

stream.on("data", (chunk) => {
  console.log("Received chunk:", chunk.length);
});

stream.on("end", () => {
  console.log("Reading completed");
});

stream.on("error", (error) => {
  console.error("Read failed:", error);
});

stream.on("close", () => {
  console.log("File resource closed");
});
```

### Code: writable backpressure

``` javascript
const fs = require("node:fs");

const output = fs.createWriteStream("output.txt");

function writeMany(items) {
  let index = 0;

  function write() {
    while (index < items.length) {
      const canContinue = output.write(items[index]);
      index++;

      if (!canContinue) {
        // Internal buffer is full. Wait for drain.
        output.once("drain", write);
        return;
      }
    }

    output.end();
  }

  write();
}

output.on("finish", () => console.log("All writes completed"));
output.on("error", console.error);

writeMany(["one\n", "two\n", "three\n"]);
```

### Backpressure --- important senior-level concept

Backpressure prevents a fast producer from overwhelming a slow consumer.
When `writable.write()` returns `false`, stop writing until the `drain`
event. In production, prefer `stream.pipeline()` for piping streams
because it coordinates errors and cleanup.

``` javascript
const fs = require("node:fs");
const { pipeline } = require("node:stream");
const { promisify } = require("node:util");

const pipelineAsync = promisify(pipeline);

async function copyFile() {
  await pipelineAsync(
    fs.createReadStream("input.txt"),
    fs.createWriteStream("output.txt")
  );
}
```

### Follow-up questions

1.  What is backpressure? Flow control that prevents a producer from
    overwhelming a consumer.
2.  Difference between `end` and `finish`? `end` is readable completion;
    `finish` is writable completion.
3.  Difference between `pipe()` and `pipeline()`? `pipeline()` provides
    more robust error propagation and cleanup.
4.  Why are streams memory-efficient? They process data in chunks
    instead of loading the entire resource into memory.
5.  What happens if an EventEmitter emits `error` without a listener?
    For a normal Node.js EventEmitter, an unhandled `error` event is
    thrown and can terminate the process.

**Memory hook:** Readable = `data`, `end`; writable = `drain`, `finish`;
both can have `error` and `close`.

------------------------------------------------------------------------

## 21. What is a closure?

### Short interview answer

A closure is created when a function remembers and can access variables
from its lexical scope even after the outer function has finished
executing. Closures are useful for data privacy, function factories,
callbacks, memoization, and maintaining state.

### Basic example

``` javascript
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

`createCounter()` has completed, but the returned function still has
access to `count`. That retained lexical environment is the closure.

### Practical example: private state

``` javascript
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      if (amount <= 0) throw new Error("Amount must be positive");
      balance += amount;
    },
    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(1000);
account.deposit(500);
console.log(account.getBalance()); // 1500
```

The `balance` variable cannot be accessed directly from outside the
returned methods.

### Common interview trap: `var` in a loop

``` javascript
for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// 4, 4, 4
```

`var` is function-scoped, so callbacks share the same `i`.

Fix with `let`, which creates a new block-scoped binding per loop
iteration:

``` javascript
for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// 1, 2, 3
```

### Follow-up questions

1.  Is a closure always created when a function is defined? Functions
    have access to their lexical environment; the term closure is
    especially useful when that environment is retained.
2.  Can closures cause memory leaks? They can retain references to large
    objects longer than intended.
3.  Where do you use closures in React? Event handlers, hooks, callbacks
    and custom hooks. Be aware of stale closures when callbacks capture
    outdated state.
4.  What is a stale closure? A callback uses values captured from an
    earlier render or scope rather than the latest values.

**Memory hook:** A closure is a function plus the lexical environment it
remembers.

------------------------------------------------------------------------

# Part 2 --- Node.js asynchronous programming

## 13. Explain how the Node.js event loop works and why it is important

### Short interview answer

Node.js uses an event loop to handle asynchronous operations without
blocking the JavaScript thread while waiting for I/O. JavaScript
callbacks execute on the main thread, while many I/O operations are
handled by the operating system or libuv's worker pool. When an
operation completes, its callback is scheduled for execution. This
allows Node.js to handle many concurrent I/O requests efficiently.

### Main components

-   **Call stack:** Executes synchronous JavaScript.
-   **Event loop:** Coordinates when eligible callbacks execute.
-   **libuv:** Provides the event loop and asynchronous I/O support.
-   **Operating system:** Handles many network I/O operations.
-   **libuv worker pool:** Handles selected operations such as many
    filesystem operations, DNS lookup operations such as `getaddrinfo`,
    and some crypto tasks.
-   **Queues:** Hold callbacks and microtasks until they can execute.

### Simplified flow

``` text
Request arrives
      |
      v
JavaScript runs on call stack
      |
      +---- synchronous work executes now
      |
      +---- async I/O is initiated
                   |
                   v
          OS / libuv worker pool
                   |
                   v
          Completion callback queued
                   |
                   v
             Event loop
                   |
                   v
          Callback runs on JS thread
```

### Event-loop phases

A simplified list of the important libuv phases:

1.  **Timers:** Executes eligible `setTimeout()` and `setInterval()`
    callbacks.
2.  **Pending callbacks:** Executes certain deferred system-operation
    callbacks.
3.  **Idle/prepare:** Internal libuv work.
4.  **Poll:** Retrieves and processes I/O events.
5.  **Check:** Executes `setImmediate()` callbacks.
6.  **Close callbacks:** Executes certain close-event callbacks.

Promise microtasks and `process.nextTick()` are not additional libuv
phases. They are processed at specific points between callback
execution.

### Code example

``` javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

process.nextTick(() => {
  console.log("Next tick");
});

console.log("End");
```

In typical CommonJS execution, output is:

``` text
Start
End
Next tick
Promise
Timer
```

### Why is it important?

1.  It helps Node.js serve many I/O-bound requests without creating one
    JavaScript thread per request.
2.  It enables non-blocking APIs.
3.  It explains why CPU-heavy synchronous work can delay every other
    request.
4.  It helps diagnose latency, event-loop blocking, and throughput
    problems.

### Important clarification

Node.js is not magically parallel for JavaScript execution on the main
thread. A long synchronous loop blocks that thread. For CPU-heavy work,
use worker threads, separate processes, or an external job-processing
system, depending on the workload.

### Follow-up questions

1.  Is Node.js single-threaded? JavaScript execution in a given isolate
    is typically on one thread, but Node.js uses OS facilities and a
    worker pool, and can use worker threads.
2.  Does every async operation use the libuv thread pool? No. Network
    I/O is generally handled by the OS; selected operations use the
    pool.
3.  What blocks the event loop? Synchronous CPU-heavy work, large JSON
    parsing/stringifying, expensive regular expressions, and synchronous
    filesystem APIs.
4.  How do you monitor event-loop delay? Use
    `perf_hooks.monitorEventLoopDelay()` and application monitoring.

**Memory hook:** JavaScript starts work; OS/libuv handles waiting; the
event loop schedules completed work back onto JavaScript.

------------------------------------------------------------------------

## 14. Difference between `process.nextTick()`, Promise microtasks, and `setImmediate()`

### Short interview answer

`process.nextTick()` schedules a callback in Node.js's next-tick queue.
Promise callbacks such as `.then()` run as microtasks. `setImmediate()`
schedules a callback in the event loop's check phase. In typical
CommonJS code, next-tick callbacks run before Promise microtasks, and
both are processed before the event loop continues to a later phase.
`setImmediate()` runs in the check phase.

### Comparison

  -----------------------------------------------------------------------
  API                     Queue / scheduling      Typical use
  ----------------------- ----------------------- -----------------------
  `process.nextTick()`    Node next-tick queue    Defer work until
                                                  current operation
                                                  completes

  `Promise.then()` /      Microtask queue         Promise continuation
  `queueMicrotask()`                              and microtask work

  `setImmediate()`        Event loop check phase  Schedule work after the
                                                  poll phase

  `setTimeout(fn, 0)`     Timers phase, after     Schedule a timer
                          minimum threshold       callback
  -----------------------------------------------------------------------

### Example

``` javascript
console.log("A");

process.nextTick(() => console.log("B - nextTick"));

Promise.resolve().then(() => console.log("C - Promise"));

setImmediate(() => console.log("D - immediate"));

console.log("E");
```

Typical CommonJS output:

``` text
A
E
B - nextTick
C - Promise
D - immediate
```

### Important caveats

-   Do not rely on a universal ordering between `setTimeout(fn, 0)` and
    `setImmediate()` when both are scheduled from the top level; timing
    and execution context matter.
-   In ES modules, top-level scheduling details can differ because
    module evaluation itself runs through Promise machinery.
-   Recursively scheduling `process.nextTick()` can starve the event
    loop and delay I/O.
-   `setImmediate()` is not the same as "run immediately"; it runs in
    the check phase.

### Follow-up questions

1.  Which runs first in typical CommonJS after synchronous code:
    `nextTick` or Promise microtasks? `process.nextTick()`.
2.  Can `nextTick` starve I/O? Yes, if recursively scheduled without
    yielding.
3.  Difference between `setTimeout(0)` and `setImmediate()`? They use
    different phases; their relative order at top level is not
    guaranteed.
4.  What does `queueMicrotask()` do? It schedules a microtask, similar
    to Promise reaction callbacks.

**Memory hook:** `nextTick` first in typical Node callback checkpoints;
Promise microtasks next; `setImmediate` in check phase.

------------------------------------------------------------------------

## 22. How do you handle errors in asynchronous code in Node.js?

### Short interview answer

I handle asynchronous errors based on the API style. For `async/await`,
I use `try/catch` and pass unexpected errors to centralized error
middleware. For promise chains, I use `.catch()`. For callback-based
APIs, I handle the error-first callback argument. For streams and
EventEmitters, I register error handlers or use `pipeline()`. I also log
errors with request context, return safe responses, and avoid exposing
internal stack traces to clients.

### 1. `async/await`

``` javascript
async function getUser(userId) {
  try {
    return await userService.findById(userId);
  } catch (error) {
    logger.error({ error, userId }, "Failed to fetch user");
    throw error; // Preserve failure for caller
  }
}
```

### 2. Express centralized error middleware

``` javascript
app.get("/users/:id", async (req, res, next) => {
  try {
    const user = await getUser(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ data: user });
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  logger.error({
    error,
    method: req.method,
    path: req.path,
    requestId: req.id
  });

  if (res.headersSent) return next(error);

  res.status(error.statusCode || 500).json({
    message: error.statusCode ? error.message : "Internal server error",
    requestId: req.id
  });
});
```

For Express 5, rejected promises from async route handlers are forwarded
to error handling automatically. Explicit `try/catch` and `next(error)`
remain useful for compatibility and clarity in examples or older Express
versions.

### 3. Promise chain

``` javascript
fetchData()
  .then(processData)
  .catch(handleError);
```

### 4. Callback API

``` javascript
const fs = require("node:fs");

fs.readFile("data.txt", "utf8", (error, data) => {
  if (error) {
    console.error("Read failed:", error);
    return;
  }
  console.log(data);
});
```

### 5. Stream errors

``` javascript
const { pipeline } = require("node:stream");
const fs = require("node:fs");

pipeline(
  fs.createReadStream("input.txt"),
  fs.createWriteStream("output.txt"),
  (error) => {
    if (error) console.error("Pipeline failed:", error);
    else console.log("Pipeline completed");
  }
);
```

### Production principles

-   Distinguish expected business errors (validation, not found,
    conflict) from unexpected internal failures.
-   Do not swallow errors or return fake success.
-   Do not send stack traces, credentials, tokens, or sensitive data to
    clients or logs.
-   Include correlation/request IDs so one request can be traced across
    services.
-   Set timeouts and cancellation where appropriate.
-   Retry only transient failures, with bounded attempts and backoff;
    avoid blindly retrying non-idempotent operations.
-   Handle process-level failures through a deliberate shutdown/restart
    strategy. Do not treat `uncaughtException` as a safe way to continue
    normal operation.

### Follow-up questions

1.  Difference between operational and programmer errors? Operational
    errors are expected runtime failures; programmer errors indicate
    bugs or invalid assumptions.
2.  Should every error be retried? No. Validation and authorization
    errors should not be retried; transient failures may be.
3.  What is an unhandled rejection? A rejected Promise without a timely
    rejection handler.
4.  Why use correlation IDs? To connect logs and traces across a
    distributed request.

**Memory hook:** Catch, classify, log safely, respond consistently, and
propagate when the current layer cannot recover.

------------------------------------------------------------------------

## 23. Your Node.js API receives 100 concurrent requests, but each request performs a CPU-intensive calculation for 500 ms. What problem do you expect?

### Short interview answer

The main problem is event-loop blocking. If the CPU-intensive
calculation runs synchronously on the main JavaScript thread, each
calculation prevents the event loop from processing other callbacks.
Requests queue up, latency increases, throughput falls, and health
checks or unrelated I/O can be delayed. I would move CPU-heavy work to
worker threads, a worker process pool, or a background job system,
depending on whether the work needs an immediate response.

### Why?

A 500 ms synchronous calculation occupies the JavaScript thread for half
a second. It does not matter that 100 clients are concurrent: their
callbacks cannot all execute simultaneously on one event-loop thread.

### Bad example

``` javascript
app.get("/calculate", (req, res) => {
  const result = expensiveCalculation(); // Blocks event loop
  res.json({ result });
});
```

### Better approach: worker threads

A simplified worker example:

**main.js**

``` javascript
const { Worker } = require("node:worker_threads");
const path = require("node:path");

function runCalculation(input) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(
      path.join(__dirname, "calculation-worker.js"),
      { workerData: input }
    );

    worker.once("message", resolve);
    worker.once("error", reject);
    worker.once("exit", (code) => {
      if (code !== 0) reject(new Error(`Worker exited: ${code}`));
    });
  });
}

app.get("/calculate", async (req, res, next) => {
  try {
    const result = await runCalculation(Number(req.query.value));
    res.json({ result });
  } catch (error) {
    next(error);
  }
});
```

**calculation-worker.js**

``` javascript
const { parentPort, workerData } = require("node:worker_threads");

function expensiveCalculation(value) {
  let total = 0;
  for (let i = 0; i < value; i++) {
    total += Math.sqrt(i);
  }
  return total;
}

parentPort.postMessage(expensiveCalculation(workerData));
```

This illustrates the concept. In production, do not create an unlimited
new worker for every request. Use a bounded worker pool, queue,
admission control, and timeouts.

### Choosing the right solution

  -----------------------------------------------------------------------
  Workload                            Suitable approach
  ----------------------------------- -----------------------------------
  CPU-heavy calculation needed        Worker thread pool
  immediately                         

  Long-running work that can finish   Queue + background workers
  later                               

  Independent service needing         Separate worker service/process
  separate scaling                    

  I/O-heavy API                       Async non-blocking I/O
  -----------------------------------------------------------------------

### Follow-up questions

1.  Worker threads vs cluster? Worker threads run JavaScript in parallel
    within a process; cluster creates multiple Node.js processes.
2.  Does increasing the number of workers always improve performance?
    No. Too many workers cause CPU contention and memory overhead.
3.  How do you protect the API under overload? Rate limiting, bounded
    queues, load shedding, timeouts and concurrency limits.
4.  How do you measure event-loop blocking? Event-loop delay/utilization
    metrics and profiling.

**Memory hook:** I/O-bound work benefits from async I/O; CPU-bound work
needs parallel execution or offloading.

------------------------------------------------------------------------

# Part 3 --- Coding and algorithmic problem solving

## 20. Move all zeroes to the end while preserving the order of non-zero elements

### Problem

Input:

``` text
[0, -1, 1, 0, 4, 2, 0, -2, 0]
```

Output:

``` text
[-1, 1, 4, 2, -2, 0, 0, 0, 0]
```

The order of non-zero elements must remain unchanged. Prefer an in-place
solution if the interviewer asks for it.

### Approach 1: Extra array --- easiest to explain

``` python
def move_zeroes(nums):
    non_zero = [x for x in nums if x != 0]
    zero_count = len(nums) - len(non_zero)
    return non_zero + [0] * zero_count

nums = [0, -1, 1, 0, 4, 2, 0, -2, 0]
print(move_zeroes(nums))
```

-   Time: **O(n)**
-   Extra space: **O(n)**

### Approach 2: Two pointers --- in-place and optimal

Use a write pointer to track the next position for a non-zero value.
Scan the array with a read pointer. When a non-zero value is found,
place it at the write pointer and advance the write pointer. Finally,
fill the remaining positions with zeroes.

``` python
def move_zeroes(nums):
    write = 0

    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write] = nums[read]
            write += 1

    while write < len(nums):
        nums[write] = 0
        write += 1

    return nums

nums = [0, -1, 1, 0, 4, 2, 0, -2, 0]
print(move_zeroes(nums))
```

Output:

``` text
[-1, 1, 4, 2, -2, 0, 0, 0, 0]
```

-   Time: **O(n)** --- one scan plus filling the remaining positions.
-   Extra space: **O(1)** --- modifies the input array.
-   Stability: **Yes**, the relative order of non-zero values is
    preserved.

### Dry run

  Read value   Action               Write pointer
  ------------ ------------------ ---------------
  0            Skip                             0
  -1           Write at index 0                 1
  1            Write at index 1                 2
  0            Skip                             2
  4            Write at index 2                 3
  2            Write at index 3                 4
  0            Skip                             4
  -2           Write at index 4                 5
  0            Skip                             5

Then fill indices 5 through 8 with zero.

### Follow-up questions

1.  Why not sort the array? Sorting changes the relative order of
    non-zero elements.
2.  Can you solve it in one pass? Yes, a swap-based two-pointer variant
    can do it, but the write-and-fill version is easy to reason about
    and preserves order.
3.  What if there are no zeroes? The array remains unchanged.
4.  What if every element is zero? The array remains all zeroes.

**Memory hook:** Read scans; write remembers where the next non-zero
belongs; fill the tail with zero.

------------------------------------------------------------------------

## 4. Find the minimum number of servers required using binary search

### Clarify the problem first

The examples imply that for a fixed load `L`, the predicate is
monotonic:

-   `B` means `canHandle(L, servers)` is false.
-   `G` means it is true.
-   Once a server count can handle the load, every larger count can also
    handle it.

Example 1:

``` text
Servers:  1  2  3  4  5
Result:   B  G  G  G  G
Answer:   2
```

Example 2:

``` text
Servers:  1  2  3  4  5  6  7  8  9  10
Result:   B  B  B  B  B  B  G  G  G  G
Answer:   7
```

### Short interview answer

I would use binary search on the number of servers. Since
`canHandle(load, servers)` is monotonic, I can search for the first
server count that returns true. At each step, I check the middle value.
If it can handle the load, I store it as a possible answer and search
left for a smaller valid count. Otherwise, I search right.

### Python implementation

``` python
def min_servers(load, max_servers, canHandle):
    left, right = 1, max_servers
    answer = -1

    while left <= right:
        mid = left + (right - left) // 2

        if canHandle(load, mid):
            answer = mid
            right = mid - 1  # Try to find a smaller valid count
        else:
            left = mid + 1   # Need more servers

    return answer
```

### Example test

``` python
def can_handle(load, servers):
    # Example capacity: each server handles 150 units.
    return servers * 150 >= load

print(min_servers(1000, 5, can_handle))   # -1
print(min_servers(1000, 10, can_handle))  # 7
```

For the exact supplied examples, use a mock predicate matching the B/G
sequences:

``` python
def first_true_from_results(results):
    left, right = 0, len(results) - 1
    answer = -1

    while left <= right:
        mid = (left + right) // 2

        if results[mid] == "G":
            answer = mid + 1  # Convert zero-based index to server count
            right = mid - 1
        else:
            left = mid + 1

    return answer

print(first_true_from_results(["B", "G", "G", "G", "G"]))  # 2
print(first_true_from_results(["B", "B", "B", "B", "B",
                               "B", "G", "G", "G", "G"])) # 7
```

### Complexity

-   Time: **O(log S)** calls to `canHandle()`.
-   Extra space: **O(1)**.
-   If one `canHandle()` call itself takes `T` time, total time is **O(T
    log S)**.

### Edge cases to mention

-   If no server count can handle the load, return `-1` or a defined
    "not possible" result.
-   If one server is enough, return `1`.
-   If `max_servers` is zero, validate the input according to the API
    contract.
-   The monotonic property is essential. If results can change from good
    back to bad, binary search is not valid.
-   If `canHandle()` is expensive or has side effects, confirm that
    repeated calls are safe and deterministic.

### Follow-up questions

1.  Why binary search? Because the predicate is monotonic and we need
    the first true value.
2.  Why set `right = mid - 1` after true? We already have a valid answer
    and want to see if a smaller one works.
3.  What if the predicate is not monotonic? Binary search cannot
    guarantee the answer; use another approach or establish a monotonic
    capacity model.
4.  What is the difference between binary search on an array and binary
    search on an answer? Here we search a numeric answer space using a
    feasibility predicate.

**Memory hook:** First true in a false-false-true-true sequence: true
means save and go left; false means go right.

------------------------------------------------------------------------

# Part 4 --- Databases and backend engineering

## 18. How do database indexes work, and when can an index hurt performance?

### Short interview answer

A database index is an additional data structure that helps the database
locate rows without scanning the entire table. Many relational databases
use B-tree or B+ tree indexes for common lookup and range operations.
Indexes can improve reads, filtering, joins and sorting, but they
consume storage and make writes more expensive because the database must
maintain the index whenever indexed data changes.

### Example

Suppose a `customers` table contains millions of rows and queries
frequently filter by `email`.

``` sql
CREATE INDEX idx_customers_email
ON customers(email);

SELECT id, name
FROM customers
WHERE email = 'user@example.com';
```

Without a useful index, the database may scan many rows. With the index,
it can locate matching entries more efficiently.

### Composite indexes

``` sql
CREATE INDEX idx_orders_customer_status_created
ON orders(customer_id, status, created_at);
```

Column order matters. This index is generally useful for predicates
beginning with `customer_id`, and can support combinations that use the
leftmost prefix. It is not automatically ideal for queries filtering
only by `status`.

### When indexes hurt

1.  **Write overhead:** Inserts, updates and deletes must maintain
    indexes.
2.  **Storage:** Each index takes disk and memory.
3.  **Low selectivity:** An index on a column with very few distinct
    values may not help a query, depending on the data and optimizer.
4.  **Too many indexes:** They increase maintenance cost and can make
    write-heavy workloads slower.
5.  **Wrong composite order:** The index may not support the actual
    query pattern.
6.  **Stale statistics:** The optimizer may choose a poor plan if
    statistics are inaccurate.
7.  **Functions or implicit conversions:** Applying a function to an
    indexed column can prevent efficient index use unless a matching
    expression/function index is available.

### How I investigate

``` sql
EXPLAIN
SELECT *
FROM orders
WHERE customer_id = 42
  AND status = 'PENDING';
```

Use the database's execution-plan tools (for example, `EXPLAIN ANALYZE`
where supported) to inspect scans, join strategy, estimated versus
actual rows, sorting, and execution time. Check real workload patterns
before adding an index.

### Follow-up questions

1.  What is a clustered index? A storage organization where table rows
    are organized according to the clustered key in databases that
    support this concept.
2.  Can a table have multiple indexes? Yes; it can have multiple
    secondary indexes, subject to database-specific rules.
3.  What is a covering index? An index containing all columns needed by
    a query, potentially avoiding extra table lookups.
4.  Why does column order matter in a composite index? Because many
    B-tree indexes are most effective when query predicates use the
    leading columns.
5.  Does an index always make a query faster? No. The optimizer may
    correctly prefer a scan for small tables or queries returning a
    large proportion of rows.

**Memory hook:** Indexes speed up reads but add cost to writes, storage
and maintenance.

------------------------------------------------------------------------

## 17. What is the N+1 query problem? How would you solve it?

### Short interview answer

The N+1 problem occurs when an application first executes one query to
fetch a list of records and then executes one additional query for each
record to fetch related data. For N records, this creates N+1 database
queries. I solve it using joins, eager loading, batching, or a
DataLoader-style approach, depending on the data model and API
requirements.

### Example

Imagine fetching 100 orders and then fetching the customer for each
order.

``` javascript
const orders = await Order.findMany();

for (const order of orders) {
  order.customer = await Customer.findUnique({
    where: { id: order.customerId }
  });
}
```

This can execute 1 query for orders plus 100 customer queries: **101
queries**.

### Solution 1: Join / eager loading

Use a database join or ORM relation include where appropriate:

``` javascript
const orders = await prisma.order.findMany({
  include: {
    customer: true
  }
});
```

The ORM may use a join or another optimized query strategy depending on
the database and configuration.

### Solution 2: Batch fetch

``` javascript
const orders = await prisma.order.findMany();

const customerIds = [...new Set(orders.map(o => o.customerId))];

const customers = await prisma.customer.findMany({
  where: {
    id: { in: customerIds }
  }
});

const customerById = new Map(
  customers.map(customer => [customer.id, customer])
);

const result = orders.map(order => ({
  ...order,
  customer: customerById.get(order.customerId) ?? null
}));
```

This reduces the pattern to a small fixed number of queries.

### Solution 3: DataLoader in GraphQL

DataLoader batches and caches loads within a request.

``` javascript
const DataLoader = require("dataloader");

const customerLoader = new DataLoader(async (ids) => {
  const customers = await prisma.customer.findMany({
    where: { id: { in: ids } }
  });

  const byId = new Map(customers.map(c => [c.id, c]));
  return ids.map(id => byId.get(id) ?? null);
});

// Resolver
const resolvers = {
  Order: {
    customer: (order) => customerLoader.load(order.customerId)
  }
};
```

The returned array must match the original key order. DataLoader
instances should generally be scoped to a request when authorization or
tenant context affects the result.

### How I verify the fix

-   Count SQL queries before and after.
-   Inspect query logs and execution plans.
-   Measure endpoint latency under realistic data volume.
-   Confirm pagination and authorization still work.
-   Check that batching does not fetch excessive data.

### Follow-up questions

1.  Is N+1 only a GraphQL problem? No. It occurs in REST endpoints, ORM
    loops and any code that performs per-record related lookups.
2.  Join vs DataLoader? Joins can be efficient for relational retrieval;
    DataLoader is useful for resolver-driven access and batching.
3.  Can DataLoader cause stale data? Its cache is usually
    request-scoped; cache invalidation and scope matter.
4.  Can a join create duplicate rows? Yes, especially with one-to-many
    relations; pagination and aggregation need care.

**Memory hook:** One list query plus one query per item = N+1. Fetch
related data in batches.

------------------------------------------------------------------------

## 19. What is a database deadlock? How would you troubleshoot and prevent it?

### Short interview answer

A deadlock occurs when two or more transactions wait for resources held
by one another, so none can continue. The database detects the cycle and
usually aborts one transaction as the victim. I troubleshoot it by
inspecting deadlock logs and transaction statements, identifying the
lock order, and then reducing transaction duration, accessing records in
a consistent order, and adding suitable indexes.

### Example

-   Transaction A locks row 1 and then requests row 2.
-   Transaction B locks row 2 and then requests row 1.
-   A waits for B; B waits for A.
-   The database detects the cycle and aborts one transaction.

### Example SQL concept

``` sql
-- Transaction A
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;

-- Transaction B, if it locks rows in reverse order
BEGIN;
UPDATE accounts SET balance = balance - 50 WHERE id = 2;
UPDATE accounts SET balance = balance + 50 WHERE id = 1;
COMMIT;
```

Exact behavior depends on the database engine and isolation level, but
inconsistent lock ordering can create a deadlock risk.

### Prevention

1.  Access rows/tables in a consistent order in all transactions.
2.  Keep transactions short; do not make network calls while holding
    database locks.
3.  Add indexes so statements lock or scan fewer rows where appropriate.
4.  Update only the rows needed.
5.  Use an appropriate isolation level; do not weaken isolation without
    understanding correctness implications.
6.  Implement bounded retries for recognized deadlock/serialization
    errors, with backoff and idempotent transaction logic.

### Troubleshooting checklist

-   Capture the database deadlock report.
-   Identify the involved transactions and SQL statements.
-   Check lock types, indexes, isolation level and execution plans.
-   Determine whether transactions lock rows in different orders.
-   Reproduce under concurrent load.
-   Apply the smallest safe change and monitor deadlock frequency.

### Follow-up questions

1.  Is a deadlock the same as a slow query? No. A slow query may be
    executing slowly; a deadlock is a cyclic wait.
2.  Does the database resolve deadlocks? Most production relational
    engines detect them and abort a victim transaction.
3.  Should we retry? Often yes for transient deadlock victims, but retry
    the complete transaction with bounded backoff and safe idempotency.
4.  Can indexes prevent deadlocks? They can reduce scanned/locked rows
    and duration, but do not guarantee deadlock elimination.

**Memory hook:** Deadlock = circular waiting. Fix lock order, shorten
transactions, inspect the deadlock report.

------------------------------------------------------------------------

## 16. A payment API receives the same request twice because the client retries after a timeout. How do you prevent duplicate transactions?

### Short interview answer

I would implement idempotency. The client sends a unique idempotency key
for a logical payment operation. The server stores that key with the
request identity and final result under a unique database constraint. If
the same key is received again, the server returns the existing result
rather than creating another transaction. The payment creation and
idempotency record must be coordinated transactionally, and external
payment-provider calls need their own idempotency strategy.

### Request example

``` http
POST /payments
Idempotency-Key: 9a2f...unique-operation-id
Content-Type: application/json
```

``` json
{
  "fromAccount": "A123",
  "toAccount": "B456",
  "amount": 500
}
```

### Database design concept

``` sql
CREATE TABLE idempotency_records (
  id BIGINT PRIMARY KEY,
  idempotency_key VARCHAR(100) NOT NULL UNIQUE,
  request_hash VARCHAR(64) NOT NULL,
  status VARCHAR(20) NOT NULL,
  response_json JSON,
  created_at TIMESTAMP NOT NULL
);
```

A unique constraint is essential. Application-level "check then insert"
without a database uniqueness guarantee has a race condition.

### Simplified flow

1.  Validate the idempotency key and request.
2.  Compute a stable hash of the relevant request payload.
3.  Attempt to create or claim the idempotency record.
4.  If the key already exists, compare the request hash.
5.  If the same request is complete, return the stored response.
6.  If the same request is still processing, return a defined
    in-progress response or safely wait/poll.
7.  If the key is reused with a different payload, reject it.
8.  Execute the payment workflow with durable state and safe
    provider-side idempotency.
9.  Persist the outcome and return it.

### Important production detail

Do not hold a database transaction open across a slow external network
call unless there is a carefully designed reason. A robust payment
workflow often uses a durable state machine such as `PENDING`,
`PROCESSING`, `SUCCEEDED`, `FAILED`, reconciliation and provider
idempotency. Handle crashes between the provider accepting the payment
and your service recording the response.

### Follow-up questions

1.  What if two identical requests arrive simultaneously? The unique
    constraint/atomic claim ensures only one owns the operation; the
    other reads or waits for its state.
2.  What if the client sends the same key with a different amount?
    Reject it using the stored request hash.
3.  What if the service crashes after charging but before saving
    success? Use provider idempotency, durable state, and reconciliation
    to discover the provider outcome safely.
4.  Is exactly-once delivery guaranteed in distributed systems? Usually
    not end-to-end. Design for at-least-once delivery with idempotent
    processing and deduplication.
5.  How long should idempotency keys be retained? Define a retention
    period based on business, provider and retry requirements; do not
    assume one universal duration.

**Memory hook:** Same operation + same key = same outcome, not a second
payment.

------------------------------------------------------------------------

# Part 5 --- Scalable backend architecture

## 5 and 8. How would you design a scalable Node.js service for a high-volume application?

### Short interview answer

I would start by understanding traffic patterns, latency targets,
availability requirements, data consistency and failure expectations. I
would keep the Node.js service stateless so multiple instances can run
behind a load balancer. I would use asynchronous I/O for network and
database calls, connection pooling, caching where appropriate,
pagination, rate limiting, timeouts, observability and horizontal
scaling. For CPU-heavy work or long-running tasks, I would offload work
to worker threads or a queue-based worker service. I would also design
for downstream failures and graceful degradation.

### High-level architecture

``` text
Clients
   |
CDN / WAF (where applicable)
   |
Load Balancer / API Gateway
   |
   +-----------------------------+
   |                             |
Node.js Instance 1         Node.js Instance N
   |                             |
   +-------------+---------------+
                 |
       Cache (e.g. Redis)
                 |
       Database / Read replicas
                 |
       Message broker (e.g. Kafka)
                 |
       Background worker services
```

### 1. Stateless application layer

-   Avoid storing user sessions only in process memory.
-   Use shared session storage or stateless signed tokens where
    appropriate.
-   Keep instances replaceable and horizontally scalable.
-   Store durable business state in a database or durable service.

### 2. Non-blocking I/O

Use async database and network clients. Avoid synchronous filesystem
calls and CPU-heavy loops on the event loop.

``` javascript
app.get("/products", async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));

    const products = await productRepository.findPage({ page, limit });
    res.json({ data: products, page, limit });
  } catch (error) {
    next(error);
  }
});
```

### 3. Database scalability

-   Use connection pooling and sensible pool limits.
-   Add indexes based on measured query patterns.
-   Avoid N+1 queries.
-   Use pagination; prefer cursor pagination for large or frequently
    changing datasets when suitable.
-   Use read replicas for read-heavy workloads if consistency
    requirements permit.
-   Use transactions only where business invariants require them.

### 4. Caching

Use Redis or another cache for frequently read data with a clear TTL and
invalidation strategy. Avoid caching sensitive user data without proper
isolation and authorization.

### 5. Asynchronous processing

Use a broker such as Kafka or a queue for work that does not need to
complete in the request-response path: notifications, report generation,
audit pipelines or downstream event processing.

Design consumers for: - Duplicate delivery. - Retry with backoff. -
Dead-letter handling. - Idempotency. - Ordering requirements. -
Monitoring consumer lag.

### 6. Resilience

-   Request timeouts.
-   Bounded retries with exponential backoff and jitter.
-   Circuit breakers where appropriate.
-   Rate limiting and load shedding.
-   Bulkheads / concurrency limits.
-   Graceful shutdown and health checks.
-   Fallbacks only when business semantics allow them.

### 7. Security

-   Authentication and authorization.
-   Input validation and output shaping.
-   Secrets management.
-   TLS.
-   Rate limits and abuse controls.
-   Least-privilege service/database permissions.
-   Audit logging for sensitive operations.

### 8. Observability

Track: - Request rate. - Error rate. - Latency percentiles (p50, p95,
p99). - CPU and memory. - Event-loop delay. - Database pool saturation
and query latency. - Cache hit ratio. - Queue lag and retry counts. -
Distributed traces and correlation IDs.

### 9. Deployment

Use CI/CD with automated tests, security checks, staged rollout (canary
or blue/green where suitable), health checks and rollback capability.

### Follow-up questions

1.  How do you scale Node.js? Horizontally for I/O-bound workloads; use
    worker threads/processes or separate workers for CPU-bound
    workloads.
2.  How do you prevent database overload? Pool limits, query
    optimization, caching, admission control and bounded concurrency.
3.  What if Redis is down? Define whether to fail open or closed per use
    case, protect the database from a cache stampede, and monitor the
    dependency.
4.  How do you handle a slow downstream service? Timeouts, bounded
    retries, circuit breakers, concurrency limits and graceful
    degradation.
5.  Why stateless services? Any healthy instance can handle a request,
    making horizontal scaling and recovery easier.
6.  How do you choose between Kafka and a work queue? Consider replay,
    ordering, throughput, consumer groups, delivery semantics and
    whether the use case is event streaming or task distribution.

**Memory hook:** Stateless + non-blocking + bounded resources +
resilient dependencies + observable deployment.

------------------------------------------------------------------------

## 15. When would you use event-driven architecture?

### Short interview answer

I use event-driven architecture when one part of a system needs to
publish that something has happened, while multiple independent
consumers may react to it asynchronously. It reduces direct coupling
between services and is useful for workflows such as payment
notifications, order processing, audit events, analytics and background
processing. I would not introduce it automatically for every service
call because it adds operational complexity and eventual-consistency
concerns.

### Example: order placed

``` text
Order Service
    |
    | OrderCreated event
    v
Message Broker
    |
    +------> Inventory Service
    |
    +------> Notification Service
    |
    +------> Analytics Service
```

The Order Service does not need to call every consumer directly.

### Example producer (conceptual)

``` javascript
await eventBus.publish("OrderCreated", {
  eventId: crypto.randomUUID(),
  orderId: order.id,
  occurredAt: new Date().toISOString()
});
```

### Example consumer

``` javascript
async function handleOrderCreated(event) {
  // Check eventId against a durable inbox/deduplication table.
  // If already processed, return safely.
  await inventoryService.reserve(event.orderId);
}
```

### Advantages

-   Loose coupling.
-   Independent scaling of consumers.
-   Asynchronous workflows.
-   Easier addition of new consumers.
-   Buffering during traffic spikes, depending on broker configuration.

### Challenges

-   Eventual consistency.
-   Duplicate delivery.
-   Ordering and replay.
-   Schema evolution.
-   Observability across services.
-   Poison messages and dead-letter queues.
-   More difficult end-to-end debugging.

### Reliability patterns

-   **Transactional outbox:** Save business data and an outgoing event
    record in the same database transaction; publish the event from the
    outbox.
-   **Idempotent consumer:** Safely process the same event more than
    once.
-   **Retry + dead-letter queue:** Retry transient failures and isolate
    messages that repeatedly fail.
-   **Schema versioning:** Evolve event contracts compatibly.
-   **Correlation ID:** Trace a business workflow across services.

### Follow-up questions

1.  Event-driven vs request-response? Events communicate that something
    happened; request-response asks for an immediate result.
2.  What is eventual consistency? Different services may temporarily
    hold different views, which converge after asynchronous processing.
3.  How do you avoid losing events after a database commit?
    Transactional outbox.
4.  How do you handle duplicate events? Idempotent consumers and
    deduplication.
5.  Is Kafka the same as a queue? Kafka is a distributed event-streaming
    platform; queue semantics and retention/consumption behavior differ
    by technology.

**Memory hook:** Publish facts, let independent consumers react, and
design for duplicates and delay.

------------------------------------------------------------------------

# Part 6 --- Senior-level ownership and behavioral questions

## 1. How do you ensure the code you deliver is production-ready?

### Short interview answer

I do not consider code production-ready merely because the happy path
works. I check correctness, edge cases, maintainability, security,
performance, test coverage, operational readiness and deployment safety.
I start with clear acceptance criteria, implement with the team's
standards, test at multiple levels, get peer review, validate the CI
pipeline and monitor the release in production.

### My production-readiness checklist

1.  **Requirements:** Business rules, acceptance criteria, failure cases
    and non-functional requirements are clear.
2.  **Design:** Responsibilities are separated; APIs and data contracts
    are defined.
3.  **Code quality:** Readable naming, modular design, consistent
    conventions and appropriate abstractions.
4.  **Validation:** Validate untrusted inputs and enforce authorization
    at the server.
5.  **Error handling:** Consistent errors, safe responses and useful
    internal logs.
6.  **Testing:** Unit, integration, contract and end-to-end tests where
    appropriate.
7.  **Performance:** Query plans, indexes, payload size, caching and
    load testing based on risk.
8.  **Security:** Secrets, access control, sensitive data handling and
    dependency checks.
9.  **Review:** Peer review, static analysis, linting and type checks.
10. **Release:** CI/CD, environment configuration, health checks and
    rollback plan.
11. **Operations:** Metrics, logs, traces, alerts and runbook/support
    readiness.

### Banking BFF example

For a banking BFF endpoint, I would verify that: - The authenticated
customer can access only their own permitted account data. - Downstream
API failures and timeouts are handled consistently. - Response mapping
does not expose unnecessary sensitive fields. - Validation and error
contracts are consistent. - Tests cover success, unauthorized access,
missing data, downstream timeout and malformed responses. - Logs contain
correlation IDs but do not expose account secrets or credentials.

### Follow-up questions

1.  What is the difference between code complete and production-ready?
2.  What tests would you require before merging a critical API?
3.  How do you handle a production bug after release?
4.  How do you decide whether performance optimization is necessary
    before release?

**Memory hook:** Correct, tested, secure, fast enough, observable,
deployable and recoverable.

------------------------------------------------------------------------

## 2. Explain ownership of significant technical work done in a previous project

### What the interviewer is evaluating

They want evidence that you personally drove a meaningful piece of
engineering work from understanding the problem through design,
implementation, testing, release and support. They are looking for
decisions and accountability, not just a list of technologies.

### Suggested answer based on your known banking BFF background

Use this as a truthful starting point and replace the bracketed details
with your actual feature and responsibilities:

> "In my banking project, I worked on the Backend-for-Frontend layer,
> where the objective was to provide frontend applications with APIs
> tailored to their use cases.
>
> I was involved in understanding the frontend and business
> requirements, defining API contracts, and implementing REST APIs using
> Node.js, Express.js, JavaScript and TypeScript.
>
> My responsibility included validating incoming requests, coordinating
> with downstream services, transforming and aggregating their responses
> into a frontend-friendly format, and implementing consistent error
> handling.
>
> I also worked on testing, debugging integration issues, participating
> in code reviews and supporting the feature through deployment and
> production troubleshooting.
>
> One important aspect of this work was making sure that the BFF did not
> simply pass downstream responses through blindly. It needed to handle
> missing data, downstream failures, response consistency and security
> requirements properly.
>
> I considered the work complete only after validating the end-to-end
> flow and supporting it through production."

### Make the answer stronger with one specific feature

Prepare these details before the interview:

  -----------------------------------------------------------------------
  Detail                              Your project-specific evidence
  ----------------------------------- -----------------------------------
  Feature owned                       \[Name the API or business
                                      feature\]

  Business problem                    \[What user/business problem did it
                                      solve?\]

  Your role                           \[What did you personally design
                                      and implement?\]

  Technical challenge                 \[Downstream dependency, data
                                      mapping, latency, reliability,
                                      etc.\]

  Decision                            \[What options did you consider and
                                      why choose one?\]

  Testing                             \[Unit, integration, contract,
                                      regression tests\]

  Production support                  \[What did you monitor or
                                      troubleshoot?\]

  Outcome                             \[Verified latency, defect,
                                      support, or delivery improvement\]
  -----------------------------------------------------------------------

### Follow-up questions

1.  What exactly did you own versus what did the team own?
2.  What was the most difficult technical decision?
3.  How did you handle a downstream service failure?
4.  How did you test the feature?
5.  What would you improve if you built it again?

**Important:** Do not invent a performance percentage or claim
end-to-end ownership if you only contributed to one part. A precise,
defensible answer is stronger than an impressive but unverifiable one.

------------------------------------------------------------------------

## 3. Tell me about a database performance problem you solved

### What the interviewer is evaluating

They want to know whether you can diagnose a database issue using
evidence rather than guessing. A strong answer explains the symptom,
measurement, root cause, fix, trade-offs and verified outcome.

### STAR answer framework

**Situation:**\
"In a backend application, an API that retrieved \[specific business
data\] was taking longer than expected under \[actual traffic/data
volume\]."

**Task:**\
"My responsibility was to identify the database-related bottleneck and
improve the API without changing its business behavior."

**Action:**\
"I first checked endpoint latency and database query timings to confirm
that the database was contributing to the delay. I inspected the SQL
query and its execution plan, reviewed the filter and join conditions,
and checked whether the relevant columns had suitable indexes. I also
looked for unnecessary repeated queries, excessive data retrieval and
N+1 behavior. Based on the evidence, I \[insert the actual fix:
added/changed an index, rewrote a query, batched lookups, reduced
selected columns, or corrected pagination\]. I then tested the result
against representative data and checked that the query still returned
the correct records."

**Result:**\
"The API became \[insert verified result, such as reduced query time
from X to Y, lower database load, or fewer queries per request\]. I also
monitored it after deployment to ensure the improvement held under real
traffic."

### Example technical explanation: missing composite index

Suppose this query is frequently used:

``` sql
SELECT id, status, created_at
FROM transactions
WHERE customer_id = ?
  AND status = ?
ORDER BY created_at DESC
LIMIT 20;
```

A candidate index might be:

``` sql
CREATE INDEX idx_tx_customer_status_created
ON transactions(customer_id, status, created_at);
```

But do not add it blindly. Inspect the query plan, cardinality, sort
behavior, write overhead and actual workload first. Depending on the
database, sort direction and included columns may matter.

### How to prove the fix

-   Compare query execution plans.
-   Compare actual query duration and rows examined.
-   Compare API p95/p99 latency.
-   Measure database CPU, I/O and connection-pool usage.
-   Test read and write impact.
-   Verify results and pagination correctness.

### Follow-up questions

1.  How do you identify a slow query?
2.  What is the difference between an index scan and a table scan?
3.  Why can an index slow down inserts?
4.  How do you handle a slow query involving multiple joins?
5.  What is the difference between offset and cursor pagination?

**Accuracy note:** Your prior project context establishes banking BFF
and backend API work, but not a specific database incident or measured
result. Use a real incident from your experience; do not present the
sample index scenario as an event that definitely happened to you.

------------------------------------------------------------------------

## 6. Tell me about a distributed-system problem you personally handled

### What the interviewer is evaluating

They want to know whether you understand failures that cross service
boundaries: timeouts, partial failures, retries, duplicate messages,
inconsistent data, ordering and observability.

### Answer structure

> "In a distributed application, one challenge I pay particular
> attention to is that a request may depend on multiple downstream
> services, and those services do not always respond at the same speed
> or remain available.
>
> In my banking BFF work, the BFF integrated with downstream services
> and had to provide a consistent response to the frontend. The
> important engineering concerns were handling downstream failures,
> preventing one slow dependency from making the entire request wait
> indefinitely, and returning a predictable error response.
>
> My approach was to understand the dependency behavior, apply
> appropriate timeouts, handle each failure path explicitly, log the
> failure with a correlation ID, and avoid retrying operations unless
> they were safe to retry. I also validated the response mapping and
> tested partial-failure scenarios.
>
> The key lesson was that a distributed request should be designed
> around the possibility that a dependency can fail independently."

Only say you implemented each specific mechanism if you actually did.

### Technical concepts to know

-   **Timeout:** Stop waiting after a defined period.
-   **Retry:** Repeat a failed operation only when appropriate; use
    bounded backoff and jitter.
-   **Circuit breaker:** Temporarily stop calls to a failing dependency.
-   **Bulkhead:** Limit how much one dependency or workload can consume.
-   **Idempotency:** Make repeated processing safe.
-   **Correlation ID:** Trace one logical request across services.
-   **Saga:** Coordinate a multi-service business transaction using
    steps and compensating actions.
-   **Outbox:** Reliably publish events associated with a database
    transaction.

### Follow-up questions

1.  What is a partial failure?
2.  Why can retries make an outage worse?
3.  How do you prevent duplicate message processing?
4.  How do you trace one request across multiple services?
5.  What is eventual consistency?
6.  When would you use a saga rather than a database transaction?

**Important:** The available project context confirms BFF integration
work but does not establish a particular distributed-system incident.
Prepare one real incident and explain your personal contribution
precisely.

------------------------------------------------------------------------

## 7. Tell me about a technical decision where you influenced other engineers

### What the interviewer is evaluating

They are assessing technical leadership without relying on job title or
authority. Show that you understood the trade-offs, listened to
alternatives, used evidence and helped the team reach a decision.

### Interview-ready structure

> "When I need to influence a technical decision, I first make sure the
> problem is clearly defined. I discuss the current limitations with the
> engineers involved and compare possible approaches based on
> maintainability, performance, complexity, reliability and delivery
> impact.
>
> I try not to push a decision only because it is my preference. I
> explain the trade-offs, use a small proof of concept or measurements
> where necessary, and invite feedback from the team.
>
> Once we agree on an approach, I document the decision and help ensure
> that the implementation follows the agreed design.
>
> For me, technical leadership means helping the team make a sound
> decision and taking responsibility for its outcome."

### Example scenario you can adapt

Suppose a BFF endpoint needs data from several independent downstream
APIs.

Options: - Sequential calls: simple, but total latency can add up. -
Parallel calls: lower latency for independent calls, but greater
concurrent downstream load. - Cached response: faster reads, but
introduces freshness and invalidation concerns.

A reasoned decision might be:

``` javascript
const [profile, accounts] = await Promise.all([
  profileClient.getProfile(userId),
  accountClient.getAccounts(userId)
]);
```

Use parallel calls only when dependencies are independent and downstream
capacity, timeouts and failure handling are understood. If partial data
is acceptable, define that contract explicitly; otherwise fail
consistently.

### Follow-up questions

1.  What if the team disagreed with your proposal?
2.  How did you compare the alternatives?
3.  Did you use a proof of concept or performance data?
4.  What happened after the decision was implemented?
5.  Can you describe a decision you later changed?

**Memory hook:** Define the problem, compare trade-offs, gather
evidence, align the team, document and own the result.

------------------------------------------------------------------------

## 12. Tell me about a complex frontend problem you solved

### What the interviewer is evaluating

They want a real example that shows frontend debugging, architecture,
state management, performance, user experience and collaboration---not
just the fact that you built a React component.

### STAR answer template

> "In a React application, I worked on \[specific screen or feature\].
> The challenge was \[actual issue: unnecessary re-renders, complex
> state synchronization, slow rendering, race conditions, difficult API
> integration, or a complicated form\].
>
> I first reproduced the issue and used browser tools and React DevTools
> to understand where the time or incorrect behavior was coming from. I
> then identified the root cause rather than applying optimizations
> blindly.
>
> I addressed it by \[actual fix: separating state, correcting effect
> dependencies, memoizing an expensive calculation, adding list
> virtualization, debouncing search, cancelling stale requests, or
> improving component boundaries\].
>
> I validated the solution with functional tests and performance
> measurements, and checked that it did not introduce regressions.
>
> The result was \[verified improvement or user-visible outcome\]."

### Example: search race condition

A user types quickly. Request A searches for `ca`; request B searches
for `cat`. Request B may return first, then the older request A may
return and overwrite the newer results.

Use cancellation:

``` jsx
import { useEffect, useState } from "react";

function Search({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    async function search() {
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) throw new Error("Search failed");

        const data = await response.json();
        setResults(data.results);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    search();
    return () => controller.abort();
  }, [query]);

  return <ul>{results.map(item =>
    <li key={item.id}>{item.name}</li>
  )}</ul>;
}
```

This is an example to explain, not a claim about a specific incident you
handled.

### Other complex frontend topics worth preparing

-   Stale closures in hooks.
-   `useEffect` dependency mistakes and request cleanup.
-   Large table/list rendering and virtualization.
-   Debounced search and cancellation.
-   State synchronization across components.
-   Authentication and route protection.
-   Error boundaries and loading/error/empty states.
-   Bundle splitting and lazy loading.
-   Accessibility and keyboard interactions.

### Follow-up questions

1.  How did you identify unnecessary React re-renders?
2.  When would you use `useMemo` and `useCallback`?
3.  How do you prevent stale API responses from overwriting current
    data?
4.  When is virtualization useful?
5.  How do you test complex frontend behavior?

**Accuracy note:** Your retrieved project history confirms frontend
skills and React preparation, but not a specific complex frontend
production incident. Replace the example with a real feature you
personally worked on.

------------------------------------------------------------------------

# Part 7 --- Final senior-level interview preparation

## How to answer experience questions confidently

Use **STAR + Technical Depth**:

  -----------------------------------------------------------------------
  Part                                What to say
  ----------------------------------- -----------------------------------
  Situation                           What was the project or business
                                      context?

  Task                                What were you personally
                                      accountable for?

  Action                              What did you investigate, design,
                                      implement and decide?

  Result                              What changed? Use verified
                                      evidence.

  Technical depth                     Explain trade-offs, failure cases
                                      and what you learned.
  -----------------------------------------------------------------------

### Avoid these weak answers

-   "We did everything as a team." --- Explain your own contribution.
-   "I optimized the database." --- Explain the query, diagnosis and
    exact change.
-   "I used Kafka." --- Explain why asynchronous messaging was needed
    and how failures were handled.
-   "I used Redis for performance." --- Explain the cache key, TTL,
    invalidation and consistency.
-   "I made the code scalable." --- Explain the bottleneck and how you
    measured improvement.

### A practical answer-length guide

-   Definition questions: 30--60 seconds.
-   Code questions: Explain the approach, code and complexity in 2--4
    minutes.
-   Architecture questions: 3--5 minutes, with a diagram and trade-offs.
-   Behavioral questions: 2--3 minutes using STAR.

## Final revision checklist

Before the interview, make sure you can explain these without reading:

-   [ ] `map()` vs `forEach()` and async iteration
-   [ ] DOM event propagation and bubbling
-   [ ] Readable/writable stream events and backpressure
-   [ ] Closures and stale closures
-   [ ] Node.js event loop and libuv
-   [ ] `nextTick`, Promise microtasks and `setImmediate`
-   [ ] Async error handling and Express middleware
-   [ ] CPU-bound work and worker threads
-   [ ] Move zeroes with stable order and O(1) extra space
-   [ ] Binary search for the first true feasibility result
-   [ ] Indexes, execution plans and composite index ordering
-   [ ] N+1 and DataLoader
-   [ ] Deadlocks and consistent lock ordering
-   [ ] Payment idempotency and duplicate delivery
-   [ ] Scalable Node.js architecture
-   [ ] Event-driven architecture, outbox and consumer idempotency
-   [ ] Production readiness
-   [ ] One genuine example each for ownership, database tuning,
    distributed systems, technical influence and frontend complexity

## Your project story preparation

Your known experience includes a banking BFF project using Node.js,
Express.js, JavaScript/TypeScript and REST APIs, with broader exposure
to Kafka, AWS, MongoDB and microservices. Build five specific stories
from work you actually performed:

1.  A BFF feature you owned from requirement to production support.
2.  A database or API performance issue you diagnosed.
3.  A downstream-service failure or distributed integration challenge.
4.  A technical decision where you helped align engineers.
5.  A complex frontend issue you personally solved.

For each story, write down the actual feature, your personal actions,
the technical trade-off, how you tested it and the verified result. If
you do not have a metric, explain the observable outcome honestly rather
than inventing one.

------------------------------------------------------------------------

**Interview mindset:** At senior level, interviewers are not only
checking whether you know an API or algorithm. They want to see how you
reason, make trade-offs, handle failure, communicate with others and
take responsibility for software in production.
