# React.js Interview Questions — Complete Answers (Beginner to Advanced)

**Based on:** `reactJS/reactjs_interview_questions_basic_to_advanced.md` in `palrishikesh07/interview`  
**Target:** Senior React Developer / Tech Lead  
**Coverage:** The source question bank's 24 sections: fundamentals, Hooks, React 18/19, performance, state management, forms, routing, lifecycle, security, accessibility, testing, TypeScript, architecture, SSR/RSC, coding, debugging, senior scenarios, machine-coding, comparisons, and readiness.

> Version note: React APIs and framework behavior evolve. React 19 examples assume React 19 and a compatible renderer/framework. Suspense data fetching, Server Components, and server Actions depend on framework or supporting-library integration. Confirm the version used by the interviewer.

## How to use this guide

For theory questions, answer in this order: **definition → how it works → code/example → real-world use → limitation/trade-off**. For coding questions, clarify requirements and edge cases, implement the simplest correct version, then discuss performance, accessibility, testing, and failure handling.

---

# 1. React Fundamentals — Beginner

### 1. What is React, and what problems does it solve?
React is a JavaScript library for building user interfaces from reusable components. It models UI as a function of props and state, updates the interface when data changes, and encourages composition. It does not prescribe a complete application architecture, router, or data-fetching solution.

### 2. What are the main features of React?
Component-based architecture, declarative rendering, one-way data flow, state and props, Hooks, reconciliation, an event system, and an ecosystem for routing, state management, testing, and server rendering.

### 3. What is a Single Page Application (SPA)?
An SPA loads an application shell and updates views in the browser without requesting a new HTML document for every navigation. Client-side routing changes the visible page. SPAs can provide fast transitions, but require deliberate handling of initial bundle size, SEO, accessibility, history, and loading states.

### 4. Library vs framework? Where does React fit?
A library provides capabilities that application code calls; a framework typically provides stronger conventions and controls more of the application lifecycle. React is primarily a UI library. Frameworks such as Next.js add routing, rendering strategies, data-loading conventions, and deployment integrations.

### 5. What is JSX? Is it mandatory?
JSX is a syntax extension that lets us describe UI using JavaScript-like markup. It is not mandatory; React elements can be created with `createElement`, though JSX is usually more readable.

### 6. How does JSX become JavaScript?
A compiler such as Babel, SWC, or the TypeScript/JSX toolchain transforms JSX into calls to the JSX runtime (or historically `React.createElement`). Browsers do not execute JSX directly.

### 7. What is the Virtual DOM?
It is a useful conceptual description of React's in-memory element tree. React reconciles descriptions of the UI and commits required host updates. It is not simply a full copy of the browser DOM recreated on every update.

### 8. Virtual DOM vs browser DOM?
The browser DOM is the actual document tree managed by the browser. React elements are lightweight descriptions of what should be rendered. React reconciles those descriptions and commits host changes to the DOM.

### 9. What is reconciliation?
Reconciliation is React's process of comparing previous and next element trees to determine which component instances can be preserved and which need updating, insertion, or removal. Type, position, and keys affect identity.

### 10. Purpose of `React.createElement()`?
It creates a React element description from a type, props, and children. JSX is normally compiled into calls to the JSX runtime, so developers rarely call it manually.

### 11. What are React elements?
React elements are immutable descriptions of UI, such as a type, props, and key. They are not DOM nodes or component instances.

### 12. Element vs component?
A component is a function or class that describes UI. An element is the description produced by JSX or `createElement`, e.g. `<UserCard name="A" />`.

### 13. What are functional components?
JavaScript functions that receive props and return React nodes. With Hooks, function components can use state, effects, context, refs, and other React capabilities.

### 14. Class vs function components?
Class components use `this`, lifecycle methods, and class state. Function components use Hooks and generally make logic reuse easier through custom Hooks. Class components remain supported; new code commonly uses functions.

### 15. Props vs state?
Props are inputs supplied by a parent; state is data owned by a component (or state-management system) that can change over time. Both are read-only from the rendering component's perspective.

### 16. Are props mutable?
No. A component must treat props as immutable. To change what a child displays, the parent updates its state and passes new props.

### 17. What is one-way data flow?
Data generally flows from parent to child through props. A child communicates changes by calling callback props supplied by its parent. This makes ownership and update paths easier to reason about.

### 18. Component composition?
Building complex UI by combining smaller components and passing content through props such as `children`. Composition is usually preferred over deeply nested inheritance.

### 19. Conditional rendering approaches?
Use `if`, ternary expressions, `&&`, early returns, or a switch over a discriminated state. Avoid confusing expressions such as `count && <Panel />` when count may be `0`, because React can render `0`.

### 20. How do you render a list?
Use `map` and provide a stable key:
```jsx
{users.map(user => <UserRow key={user.id} user={user} />)}
```

### 21. Why does React need `key`?
A key identifies a sibling element across renders. It helps React match items when a list is inserted, deleted, or reordered and preserve the correct component state.

### 22. Why avoid array indexes as keys?
If order changes, an index points to a different item. React may reuse the wrong component instance and associate input/state with the wrong record. Use stable IDs. An index is acceptable only for a truly static list that never reorders or changes.

### 23. Duplicate sibling keys?
Keys must be unique among siblings. Duplicate keys make identity ambiguous; React may reuse or omit the wrong elements and emits a development warning.

### 24. What are fragments?
Fragments group multiple children without adding an extra DOM element:
```jsx
return <><Header /><Main /><Footer /></>;
```
Use `<React.Fragment key={id}>` when a keyed fragment is needed in a list.

### 25. Controlled vs uncontrolled components?
A controlled input gets its value from React state and updates through `onChange`. An uncontrolled input stores its current value in the DOM and is commonly read using a ref or `FormData`. Controlled inputs help with immediate validation and dependent UI; uncontrolled inputs can reduce rerenders for large forms.

### 26. Purpose of `children`?
`children` lets a component receive nested content, enabling wrappers, layouts, dialogs, and composition:
```jsx
function Card({ children }) { return <section className="card">{children}</section>; }
```

### 27. Synthetic events?
React's event objects provide a consistent event interface across browsers. Modern React does not pool SyntheticEvent objects in the old way, so calling `persist()` is generally unnecessary.

### 28. React vs plain HTML event handling?
React uses camelCase props (`onClick`), passes a handler function (`onClick={handleClick}`), and handles events through its event system. HTML attributes are typically lowercase strings or inline script text.

### 29. `onClick={handleClick}` vs `onClick={handleClick()}`?
The first passes a function to run later on click. The second calls the function during render and passes its return value, often causing a bug. Use `onClick={() => handleClick(id)}` to pass arguments.

### 30. Parent to child communication?
Pass data as props.

### 31. Child to parent communication?
Pass a callback prop from parent; child calls it with the new value.

### 32. Lifting state up?
Move shared state to the closest common ancestor and pass values/callbacks down. This creates a single source of truth for components that must stay synchronized.

### 33. Prop drilling and alternatives?
Prop drilling is passing props through many intermediate components that do not use them. Alternatives include component composition, Context for broadly shared values, or a state-management library for complex shared state. Do not introduce global state for every prop.

### 34. `null`, `undefined`, and `false` in JSX?
They render no visible content. `0` is rendered as text, so `count && <Panel />` can display `0` when count is zero. Prefer `count > 0 && ...`.

### 35. Why not mutate state directly?
React relies on state identity and update scheduling. Mutation can make old and new values indistinguishable, skip expected updates, and cause bugs. Create new objects/arrays or use an immutable update helper such as Redux Toolkit's Immer integration.

---

# 2. React Rendering and Reconciliation

### 1. What causes a component to re-render?
Its state changes, its parent renders (unless an optimization can bail out), a consumed Context value changes, or an external store subscription notifies it. A render does not necessarily mean the DOM changes.

### 2. Does a parent render always render children?
Normally child components are evaluated when the parent renders. `React.memo` may skip a child when props compare equal, but local state or consumed Context changes can still render it.

### 3. Render phase vs commit phase?
During render, React calls components and calculates the next UI. During commit, React applies host changes and runs relevant commit work. Render work should be pure because React may restart or discard it.

### 4. Explain reconciliation.
React compares element types, keys, and positions. Matching elements can preserve component state; changed types or identities cause old subtrees to be removed and new ones mounted. React then commits necessary changes.

### 5. How does React update/preserve/replace a component?
At the same tree position, compatible element type and key generally preserve identity. A different type or key creates a new identity and resets state. List keys identify siblings.

### 6. How do type and key affect identity?
Type answers “what component is this?” and key distinguishes sibling instances. Same type/key in the same position generally preserves state; changing either can reset it.

### 7. What if position or key changes?
Moving a component to a different tree position or changing its key can cause it to unmount and mount as a new instance, resetting local state.

### 8. Intentionally reset state with key?
Give the component a key based on record identity:
```jsx
<ProfileEditor key={user.id} user={user} />
```
When `user.id` changes, React creates a fresh editor state.

### 9. What is batching?
React groups multiple state updates into fewer renders/commits for efficiency.

### 10. Automatic batching?
With React 18's `createRoot`, React batches updates from React handlers and many asynchronous contexts such as promises, timers, and native events. Legacy root behavior differs.

### 11. Why state appears unchanged immediately after setter?
A setter schedules an update; it does not mutate the state variable in the current render's closure. The current handler continues to see its render's snapshot.

### 12. `setCount(count + 1)` vs updater?
The first calculates from the captured `count`. The updater `setCount(prev => prev + 1)` calculates from the latest queued state and is safer for multiple updates based on previous state.

### 13. Stale state/closures?
A callback created in one render can retain values from that render. A delayed callback or effect may read an older value if dependencies or callback design are incorrect.

### 14. Avoid stale values?
Use complete effect dependencies, functional state updates, refs for mutable latest values when appropriate, or restructure logic so callbacks are recreated with current dependencies. Do not silence dependency warnings without understanding them.

### 15. Why pure render?
React can render more than once, interrupt work, or discard a render. Side effects during render could run multiple times or for UI that never commits.

### 16. What are side effects?
Interactions with systems outside rendering: network requests, subscriptions, timers, DOM APIs, logging, and imperative integrations.

### 17. Why not run effects during render?
Render must be repeatable and pure. Put synchronization with external systems in effects or event handlers, depending on what triggers the work.

### 18. Strict Mode?
A development-only tool that helps find unsafe patterns. In modern React it may re-render components and perform an extra setup/cleanup cycle for effects to expose missing cleanup. Production behavior differs.

### 19. Why effect runs more than once in development?
Strict Mode intentionally exercises setup and cleanup to check whether effects are resilient to remounting. Ensure setup is mirrored by cleanup rather than suppressing the check.

### 20. Investigate unexpected rerender?
Use React DevTools Profiler, inspect state/Context/props changes, check unstable object/function props, verify keys, and measure actual render/commit cost. Optimize only after identifying the cause.

---

# 3. React Hooks — Core Concepts

### 1. What are Hooks and why introduced?
Hooks let function components use React features such as state, effects, context, refs, and transitions. They allow stateful logic reuse without class components or render-prop/HOC nesting.

### 2. Problems solved compared with classes?
Hooks make it easier to group related logic, reuse behavior in custom Hooks, avoid `this` binding, and split lifecycle-related code by concern. They do not eliminate the need to understand lifecycle/synchronization.

### 3. Rules of Hooks?
Call Hooks only at the top level of React function components or custom Hooks, never inside conditions, loops, or nested functions. Call custom Hooks unconditionally and in the same order.

### 4–5. Why top level? Can Hooks be conditional?
React associates Hook state with call order. Conditional calls change that order and break the association. The special React 19 `use` API has different conditional-call rules; ordinary Hooks do not.

### 6. Can Hooks be used in regular functions?
No. They can be called from React function components or custom Hooks. A normal helper function can be called by a component but cannot itself call Hooks unless it is a custom Hook invoked under the Rules of Hooks.

### 7. Built-in vs custom Hook?
Built-in Hooks are provided by React (`useState`, `useEffect`). A custom Hook is a function named with `use` that composes Hooks to share stateful logic. It shares logic, not one shared state instance.

### 8. State vs local variable?
A local variable is recreated on each render and changing it does not schedule a render. State persists between renders and its setter schedules React to render again.

### 9. How does `useState` work conceptually?
It associates a state value with a component's Hook position. It returns the current render's state and a setter that schedules a future render.

### 10. Functional updater?
Use it when the next value depends on the previous value, especially with multiple queued updates or asynchronous callbacks:
```jsx
setCount(previous => previous + 1);
```

### 11. Lazy initialization?
Pass a function to `useState` when initial state is expensive:
```jsx
const [settings, setSettings] = useState(() => readSettingsFromStorage());
```
The initializer is used for initial mounting; development Strict Mode may call it more than once to detect impurities.

### 12. Same state value?
React may bail out of rendering when the next state is `Object.is`-equal to current state. Do not rely on a visible update from setting the same value.

### 13. What is `useEffect`?
It synchronizes a component with an external system: subscriptions, timers, browser APIs, imperative widgets, or network operations. It is not intended as a default place for all derived calculations or event-specific actions.

### 14. When does `useEffect` run?
After React commits the render. Exact timing relative to browser paint can vary by interaction and scheduling. Use `useLayoutEffect` only when work must happen synchronously before paint.

### 15. Empty dependency array?
The effect has no reactive dependencies, so it runs on mount and its cleanup on unmount (plus development Strict Mode's extra test cycle). It does not mean “run once under every possible development behavior.”

### 16. Omitted dependency?
The effect may capture a stale value. Include every reactive value used by the effect or restructure the code. The exhaustive-deps lint rule helps identify omissions.

### 17. Cleanup function?
The function returned from an effect. It removes subscriptions, clears timers, aborts requests, or reverses setup.

### 18. Setup/cleanup order?
On dependency change, React runs the previous cleanup before running the new setup. On unmount, cleanup runs. In Strict Mode development, React also tests setup → cleanup → setup.

### 19. Prevent memory leaks?
Clean up subscriptions and timers, abort requests where possible, remove event listeners, and avoid retaining component references unnecessarily. A state update after unmount is not automatically proof of a memory leak; the underlying resource lifecycle matters.

### 20. Cancel API request on unmount?
Use `AbortController`:
```jsx
useEffect(() => {
  const controller = new AbortController();
  fetch("/api/users", { signal: controller.signal })
    .then(r => r.json())
    .then(setUsers)
    .catch(error => {
      if (error.name !== "AbortError") setError(error);
    });
  return () => controller.abort();
}, []);
```

### 21. `useEffect` vs `useLayoutEffect`?
`useEffect` runs after commit and usually does not block paint. `useLayoutEffect` runs synchronously after DOM mutations and before browser paint, so it can measure/layout-adjust without flicker but blocks painting.

### 22. When use `useLayoutEffect`?
For layout measurement or synchronous DOM adjustments that must happen before the user sees the frame, e.g. positioning a tooltip based on measured dimensions. Avoid it for ordinary data fetching.

### 23. What is `useRef`?
Returns a stable ref object whose `.current` can hold a mutable value across renders. Commonly used for DOM nodes, timer IDs, and mutable values not needed for rendering.

### 24–25. `useRef` vs `useState`; does ref change rerender?
State updates schedule renders; changing `ref.current` does not. Use state for values that affect UI, refs for imperative/mutable values that do not.

### 26. Access DOM with ref?
```jsx
const inputRef = useRef(null);
return <input ref={inputRef} />;
```
Then call `inputRef.current?.focus()` from an event handler or effect.

### 27. `useMemo`?
Caches a calculated value between renders while dependencies remain equal. It is a performance optimization, not a semantic guarantee.

### 28. `useCallback`?
Caches a function identity between renders while dependencies remain equal. It is equivalent in concept to `useMemo(() => fn, deps)`.

### 29. `useMemo` vs `useCallback`?
`useMemo` memoizes a returned value; `useCallback` memoizes a function reference. Use them when a measured calculation or referential identity matters.

### 30–31. Should every function/value be memoized?
No. Memoization has dependency tracking and comparison costs and adds complexity. Use it for expensive calculations or to stabilize props for memoized consumers when profiling supports it.

### 32–35. Context API and limitations?
Context provides a value to descendants without manually passing props through every level. Consumers rerender when the provider's value changes (by identity comparison). Split contexts, memoize provider values where useful, colocate state, or use a selector-based store for high-frequency updates. Context is not automatically a full state-management solution.

### 36–39. `useReducer`?
It manages state transitions through a reducer `(state, action) => nextState`. Use it when state transitions are complex, related fields change together, or actions make updates easier to audit. Reducers must be pure and should not perform network requests or mutate external systems.

### 40. `useImperativeHandle`?
Customizes the value exposed through a ref, allowing a child to expose a small imperative API (e.g. `focus()` or `scrollToTop()`) instead of exposing its entire DOM node.

### 41. `forwardRef` and React 19?
Before React 19, function components commonly used `forwardRef` to receive a ref. React 19 lets function components receive `ref` as a prop, so new React 19 components often do not need `forwardRef`. Existing code remains supported during migration; verify library compatibility.

### 42. `useId`?
Generates stable IDs suitable for accessibility relationships such as `htmlFor`/`aria-describedby`. Do not use it for list keys or database IDs.

### 43. `useDebugValue`?
Adds a readable label for a custom Hook in React DevTools. It is mainly useful when developing reusable Hook libraries.

### 44. `useSyncExternalStore`?
Subscribes to an external store in a way compatible with concurrent rendering. It takes a subscribe function and snapshot getter (and optionally a server snapshot getter). Use it for integrations with stores outside React.

### 45. `useInsertionEffect`?
Runs before layout effects and is intended primarily for CSS-in-JS libraries to insert styles before layout effects measure the DOM. Application components rarely need it.

### 46–47. Custom Hook and shared state?
A custom Hook extracts reusable stateful logic. Each component calling it gets its own Hook state. To share the same state, use a common provider/store or lift state to a shared owner.

### 48. Reusable data-fetching Hook?
Model loading/success/error, accept a URL or query key, cancel stale requests, handle errors, and define cache/refetch behavior. For production applications, a server-state library often handles caching, deduplication, retries, and invalidation better.

### 49. `useDebounce`?
Store a delayed value or return a debounced callback using a timer and cleanup. Reset the timer when the input changes. A value debounce:
```jsx
function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}
```

### 50. `usePrevious`?
Store the last committed value in a ref and update it in an effect:
```jsx
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => { ref.current = value; }, [value]);
  return ref.current;
}
```
It returns the previous committed render's value; consider whether previous-value state is truly needed.

---

# 4. React 18 — Features and Interview Questions

### 1. Major React 18 features?
Concurrent rendering foundations, `createRoot`, automatic batching, transitions (`startTransition`, `useTransition`), `useDeferredValue`, improved Suspense integration, streaming SSR, and selective hydration.

### 2–3. Concurrent rendering; is it multithreading?
Concurrent rendering lets React prepare, pause, resume, or abandon render work so urgent interactions can remain responsive. It is not the same as application code running on multiple JavaScript threads; component rendering generally runs on the main thread.

### 4–5. React 18 root API; `render` vs `createRoot`?
Use `createRoot` from `react-dom/client`:
```jsx
import { createRoot } from "react-dom/client";
createRoot(document.getElementById("root")).render(<App />);
```
`ReactDOM.render` is the legacy root API and does not enable all React 18 root behavior.

### 6–7. Automatic batching and async contexts?
With `createRoot`, React batches multiple state updates in promises, timers, native handlers, and React handlers. This can reduce renders compared with legacy behavior. Use `flushSync` only for rare integrations that require immediate DOM flushing.

### 8. `startTransition`?
Marks state updates inside its callback as non-urgent:
```jsx
startTransition(() => setSelectedTab("reports"));
```
Urgent updates such as typing can be prioritized over expensive UI updates.

### 9. `useTransition`?
Returns `[isPending, startTransition]`. It lets a component mark updates as transitions and show pending feedback.

### 10. `startTransition` vs `useTransition`?
Both mark updates as non-urgent. `startTransition` is a standalone function when pending UI is not needed. `useTransition` provides an `isPending` state for rendering feedback.

### 11. What is `isPending`?
It indicates that a transition started by that Hook has not yet completed. It is not a general network loading indicator unless the transition is coordinated with relevant Suspense work.

### 12. Urgent vs non-urgent?
Urgent: input typing, clicking, immediate feedback. Non-urgent: rendering a large filtered result list, switching expensive content, or updating a complex visualization.

### 13. Real-world transition example?
Update a search input immediately, but render a large results list as a transition so keystrokes stay responsive.

### 14. `useDeferredValue`?
Returns a deferred version of a value. React can keep showing the previous value while rendering a new value in the background:
```jsx
const deferredQuery = useDeferredValue(query);
```

### 15. `useDeferredValue` vs `useTransition`?
`useTransition` marks a state update at the setter site. `useDeferredValue` defers consumption of a value when you do not own the setter or want a component to receive an older value temporarily.

### 16. When use deferred value instead of debounce?
Use deferred rendering to prioritize UI responsiveness when rendering is expensive. Use debounce to delay an action (often an API request) until input pauses. They solve different problems and can be combined.

### 17. Does `useDeferredValue` prevent network requests?
No. It changes rendering priority; it does not automatically debounce or suppress requests. Trigger network work separately with a deliberate request strategy.

### 18. How does it keep typing responsive?
The input state updates urgently while the expensive child can render using the older deferred value. React can interrupt/restart lower-priority rendering.

### 19–20. Suspense and what it coordinates?
Suspense displays a fallback while a supported child is not ready, such as a lazy-loaded component or framework-integrated data. It can coordinate loading boundaries and reveal content progressively. It does not automatically detect every fetch started inside a `useEffect`.

### 21. Streaming SSR?
The server sends HTML in chunks as parts of the page become ready instead of waiting for the entire page. Suspense boundaries can allow fallbacks and later content to stream.

### 22. Selective hydration?
The browser can hydrate parts of a server-rendered page as needed, allowing interaction with one part without waiting for every part to hydrate first.

### 23. `hydrateRoot()`?
Attaches React to HTML that was already rendered on the server:
```jsx
hydrateRoot(document.getElementById("root"), <App />);
```

### 24. Client rendering vs hydration?
Client rendering creates the UI in the browser. Hydration attaches React behavior to existing server-generated HTML. The initial client output must match server markup to avoid hydration mismatch.

### 25. Suspense data-fetching limitations?
Suspense does not automatically make arbitrary `fetch` calls in effects suspend. Data fetching requires a supported framework, library, or compatible resource integration. Coordinate error handling, caching, and server/client boundaries.

### 26. Strict Mode effect behavior in React 18?
In development, React simulates an unmount/remount cycle for effects to reveal missing cleanup and ensure effects can safely be re-established.

### 27. Migrate React 17 to 18?
Upgrade React and renderer packages together, switch to `createRoot`, review third-party libraries, test Strict Mode behavior, check automatic batching assumptions, and verify SSR/hydration. Roll out incrementally with tests and monitoring.

### 28. Which features require new root?
The new concurrent-capable root behavior, including automatic batching and concurrent features such as transitions, requires `createRoot` (or the appropriate server/hydration APIs).

### 29. Compatibility issues?
Legacy APIs, libraries relying on old render timing, effect cleanup assumptions, tests using legacy roots, SSR hydration differences, and dependencies not yet supporting React 18.

### 30. Explain concurrent rendering to a stakeholder.
“React can prioritize urgent user interactions and work on expensive screen updates in the background, so the interface remains responsive while complex content is prepared.”

---

# 5. React 19 — Features and Interview Questions

### 1. Important React 19 features?
Actions and form Actions, `useActionState`, `useFormStatus`, `useOptimistic`, the `use` API, ref as a prop for function components, improved hydration errors, and improved document metadata/resource handling. React Compiler is a separate build-time tool that can optimize components when configured.

### 2–3. What is React Compiler? Is it runtime?
React Compiler is a build-time compiler that analyzes React code and can automatically memoize values/functions/components to reduce unnecessary work. It is not the React runtime and does not replace React.

### 4. Does it reduce manual memoization?
It can reduce the need for manual `useMemo`, `useCallback`, and `React.memo` in supported code. Developers still need pure components, correct dependencies/semantics, and profiling. It does not make all performance issues disappear.

### 5–9. React 19 `use` API?
`use` can read a resource such as a Promise or Context during render. Unlike ordinary Hooks, it can be called conditionally and in loops, but still must be called from a component or Hook. Reading a pending Promise suspends to the nearest Suspense boundary; a rejected Promise is handled by an Error Boundary. Prefer stable/cached Promise identity rather than creating a new Promise every render.

Example:
```jsx
import { use, Suspense } from "react";
function UserName({ userPromise }) {
  const user = use(userPromise);
  return <h2>{user.name}</h2>;
}
function Page({ userPromise }) {
  return <Suspense fallback={<p>Loading user…</p>}>
    <UserName userPromise={userPromise} />
  </Suspense>;
}
```

### 10–11. `useActionState`?
It manages state returned by an Action, including pending state and the previous state passed to the Action. It is useful for form submission results, validation messages, and pending feedback:
```jsx
const [state, formAction, isPending] = useActionState(action, initialState);
```

### 12. What are Actions?
Actions are functions used for asynchronous mutations, often associated with forms and transitions. React can coordinate pending state and optimistic UI patterns around them. Server Actions are framework/server capabilities, not simply any client function passed to a form.

### 13–14. `useFormStatus` and where to call it?
It reads the status of the nearest parent form, including `pending`, `data`, `method`, and `action`. It must be called in a component rendered inside the form, not in the same component that creates the form if that component is not a descendant of the form:
```jsx
function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Saving…" : "Save"}</button>;
}
```

### 15–18. `useOptimistic`, optimistic UI, failure?
`useOptimistic` lets the UI display an anticipated state while an Action is pending. For a like button, immediately show the incremented count, send the mutation, then let the real state take over on success. If the Action fails, the optimistic overlay is removed and the UI returns to the underlying state; display an error or retry affordance.

### 19–21. React 19 form Actions vs `onSubmit`?
A function can be passed to `<form action={fn}>`; React invokes it as a form Action and supports pending/optimistic workflows. A traditional `onSubmit` handler receives an event and usually calls `preventDefault`, then manually reads data and updates state. Actions can simplify mutation lifecycle, but traditional handlers remain valid.

### 22–24. Metadata, stylesheets, resource hints?
React 19 improves support for rendering document metadata elements such as `<title>` and `<meta>` from components, and can hoist/manage certain stylesheet and resource-hint elements. Frameworks may provide additional orchestration. Use metadata appropriately and avoid duplicate/conflicting tags.

### 25–26. Ref handling and `forwardRef`?
React 19 function components can receive `ref` as a prop, reducing the need for `forwardRef` in new code. `forwardRef` remains relevant for compatibility with older React versions and existing libraries; migrate based on supported version range.

### 27. Hydration error reporting?
React 19 improves diagnostics for hydration mismatches, grouping related differences and providing more actionable messages. Still fix nondeterministic server/client output rather than suppressing warnings.

### 28. React 18 vs 19?
React 18 introduced the concurrent root foundation, automatic batching, transitions, deferred values, and streaming/selective hydration. React 19 builds on that with Actions, form Hooks, optimistic UI, `use`, ref-as-prop, and metadata/resource improvements.

### 29. Which React 19 features in production?
Use Actions and `useActionState` for form mutations, `useOptimistic` for responsive mutations, `useFormStatus` for submit feedback, and metadata improvements where appropriate. Adopt React Compiler only after verifying configuration, compatibility, and measurable results.

### 30. Migration checks to React 19?
Check peer dependencies, framework support, ref usage, deprecated APIs, form behavior, server/client boundaries, tests, TypeScript React types, and production build. Upgrade in a branch, run integration/E2E tests, and monitor runtime errors.

---

# 6. Performance Optimization

### 1. How improve React performance?
Measure first. Use production profiling and browser tools; reduce unnecessary renders; colocate state; virtualize large lists; split bundles; lazy-load routes; optimize images; cache server data; avoid expensive synchronous work; and measure Core Web Vitals and interaction latency.

### 2. Identify unnecessary rerenders?
Use React DevTools Profiler, “why did this render” tooling where available, inspect changed props/state/context, and compare commit duration. Do not assume every rerender is harmful.

### 3. `React.memo`?
A higher-order component that memoizes a component render based on shallow prop comparison by default. It can skip rendering when props are equal; state and consumed Context changes still cause renders.

### 4. `memo`, `useMemo`, `useCallback`?
`React.memo` memoizes a component's rendering based on props; `useMemo` memoizes a calculated value; `useCallback` memoizes a function identity.

### 5. When can `React.memo` fail?
When props change by reference each render (new object/array/function), when local state changes, or when consumed Context changes. It can also be slower if comparison costs exceed rendering savings.

### 6. Object/function references?
Objects and functions are reference values. Creating a new object/function each render means shallow comparison sees a changed prop even if its contents are equivalent.

### 7. Shallow comparison?
Compares top-level values/references rather than recursively comparing nested structures. Two objects with identical fields but different references are not shallow-equal.

### 8. Custom comparison?
Only when profiling shows shallow comparison is insufficient and a correct, inexpensive comparison can be written. Be careful: ignoring a changed function prop can preserve a stale closure.

### 9–12. Code splitting and lazy loading?
Code splitting divides JavaScript into chunks. `React.lazy(() => import("./Reports"))` loads a component when needed, and `<Suspense fallback>` displays a fallback while it loads. Route-based splitting loads page chunks on navigation; component-based splitting loads heavy features only when needed.

### 13. Tree shaking?
A bundler removes unused statically analyzable exports from modules. It works best with ES modules and side-effect-aware packages.

### 14. Bundle size and analysis?
Bundle size is the amount of JS/CSS/assets delivered. Analyze with bundler visualizers, source maps, network tools, and build reports. Identify large dependencies, duplicate packages, and unnecessary polyfills.

### 15–17. List virtualization and 50,000 rows?
Virtualization renders only visible rows plus a small overscan region. Use a virtual-list library or grid with windowing, stable keys, fixed/estimated row heights, and server-side pagination where appropriate. Also avoid expensive cell renderers and huge DOM trees.

### 18–20. Debounce vs throttle?
Debounce runs after calls stop for a specified interval (good for search input). Throttle limits execution to at most once per interval (good for scroll/resize sampling). Both reduce work, but neither replaces request cancellation or correct server-side rate limiting.

### 21. Optimize API search box?
Debounce network requests, cancel stale requests with AbortController, avoid race conditions, cache results, show loading/error/empty states, and use `useDeferredValue` for expensive local rendering if needed. Do not confuse deferred rendering with network debounce.

### 22. Avoid Context rerenders?
Split unrelated values into separate contexts, keep provider values stable when beneficial, colocate state, avoid one huge context object, and consider selector-based external stores for high-frequency updates.

### 23. State colocation?
Keep state close to the components that need it. This reduces the number of descendants affected by an update and clarifies ownership.

### 24. Cost of excessive memoization?
Extra code, dependency tracking, memory retention, comparisons, stale closure bugs, and maintenance overhead. Memoization should solve measured performance problems.

### 25. Slow dashboard?
Profile first. Parallelize or coordinate data fetching, cache server state, render widgets independently, virtualize tables, lazy-load heavy charts, defer non-urgent filtering, avoid broad Context updates, and provide per-widget loading/error boundaries.

### 26. React Profiler?
A DevTools tool that records component render/commit activity and durations, helping identify expensive subtrees and rerender causes.

### 27. Browser Performance tools?
Record interactions, inspect main-thread tasks, scripting/layout/paint, network waterfalls, long tasks, memory, and Web Vitals. Correlate browser traces with React Profiler.

### 28. Initial load vs interaction performance?
Initial load measures how quickly useful content appears and becomes usable. Interaction performance measures responsiveness after load (e.g. click-to-render, input latency). Optimize both separately.

### 29. Image lazy loading and dynamic imports?
Lazy images defer offscreen image downloads; dynamic imports defer JavaScript chunks until needed. Use dimensions/aspect ratios to avoid layout shift and preload truly critical resources.

### 30. Measure optimization?
Compare before/after using the same representative workload, production build, devices, network, and metrics. Track render duration, interaction latency, bundle/network size, memory, and user-facing metrics. Confirm no correctness regression.

---

# 7. State Management and Data Fetching

### 1–2. State types?
Local UI state belongs to a component; global/client state is shared across distant components; server state is remote data with caching and synchronization concerns; URL state is navigational/shareable state such as filters, search, and page number.

### 3. When is Context enough?
For relatively low-frequency shared values such as theme, locale, or authenticated-user information, especially when update patterns are simple.

### 4–5. When Redux Toolkit and what does Redux solve?
Use Redux Toolkit when many features share client state, transitions need to be predictable/auditable, middleware is useful, or devtools/time-travel debugging matters. Redux centralizes state transitions and data flow; it is not mandatory for every application.

### 6–7. Redux flow?
A component dispatches an action; middleware may process it; reducers calculate the next state; the store notifies subscribers; selectors provide data to components. Reducers are pure and do not perform side effects.

### 8. Redux Toolkit?
The recommended Redux approach. It reduces boilerplate through `configureStore`, `createSlice`, Immer-based immutable updates, good defaults, and RTK Query.

### 9. `createSlice`?
Defines a slice name, initial state, reducers, and generates action creators/action types and a reducer.

### 10. `configureStore`?
Creates a Redux store with good defaults such as DevTools integration and middleware configuration.

### 11–13. Selector and Reselect?
A selector reads/derives data from store state. Reselect memoizes derived results based on input selectors, avoiding recalculation and unnecessary reference changes when inputs remain the same.

### 14. Middleware?
Code that can intercept dispatch, run side effects, transform actions, log, handle async workflows, or integrate services. Redux middleware uses a chain around dispatch.

### 15. Redux Thunk?
Allows action creators to return functions that receive `dispatch` and `getState`, enabling async logic.

### 16. Redux Saga?
Uses generator functions and effects to model asynchronous workflows, cancellation, retries, race conditions, and long-running processes.

### 17. Thunk vs Saga?
Thunk is simpler and often sufficient for request/response async work. Saga is useful for complex orchestration, cancellation, background tasks, and event-driven workflows, but adds concepts and boilerplate. Choose based on complexity.

### 18. API calls with Redux Toolkit?
Use `createAsyncThunk` for request logic with pending/fulfilled/rejected actions, or RTK Query for server-state fetching/caching. Keep errors typed/normalized and handle loading states.

### 19–20. RTK Query and caching?
RTK Query defines API endpoints and generates hooks. It tracks request status, caches by endpoint/arguments, deduplicates subscriptions, supports cache lifetimes, invalidation tags, polling, and optimistic updates.

### 21. Avoid duplicate requests?
Use a server-state cache such as RTK Query/React Query, deduplicate by query key, share requests, cancel obsolete work, and avoid firing effects with unstable dependencies.

### 22. Global API errors?
Normalize errors in a shared API layer/middleware, handle authentication expiry centrally, map validation errors to forms, log correlation IDs, and show user-friendly messages. Avoid leaking server stack traces.

### 23. Persist selected Redux state?
Persist only necessary non-sensitive preferences/drafts using a persistence layer or explicit storage. Version and migrate persisted data. Avoid persisting transient loading state or credentials.

### 24. What should not be stored in Redux?
DOM nodes, functions, class instances, large ephemeral UI state that belongs locally, secrets, and server data already managed by a dedicated cache unless there is a reason. Keep state serializable where possible.

### 25. Redux Toolkit vs Zustand vs Context vs React Query?
Context: simple dependency/value sharing. Redux Toolkit: structured shared client state and middleware. Zustand: lightweight shared client store. React Query/TanStack Query: server-state fetching/cache. They can coexist when responsibilities are clear.

### 26. Server-state management?
Managing remote data with caching, freshness, synchronization, retries, invalidation, pagination, and optimistic updates. It differs from local client state.

### 27. Cache invalidation?
Marking cached data stale or removing it when a mutation changes the underlying resource. Correct invalidation keys/tags are essential to avoid stale UI.

### 28. Pagination/infinite scroll?
Use page/cursor query parameters, stable query keys, loading/error states, deduplicate records, detect end-of-list, cancel obsolete queries, and use IntersectionObserver for infinite loading. Prefer cursor pagination for frequently changing datasets.

### 29. Optimistic updates?
Update cache/UI immediately, retain a snapshot or rollback mechanism, send the mutation, reconcile with server response, and revert or show error if it fails.

### 30. Enterprise state design?
Classify state by ownership (local/global/server/URL), define feature boundaries, establish API/cache conventions, keep selectors and actions predictable, avoid duplicated sources of truth, use typed contracts, and document persistence/security rules.

---

# 8. Forms and Validation

### 1–2. Controlled/uncontrolled input?
Controlled: React state is the source of truth. Uncontrolled: DOM stores the value; use `defaultValue` and refs/FormData. Choose based on validation, complexity, and performance.

### 3. One change handler?
Use `name` attributes and update a keyed state object:
```jsx
function handleChange(event) {
  const { name, value } = event.target;
  setValues(previous => ({ ...previous, [name]: value }));
}
```
For checkbox/select/file fields, read the appropriate property rather than always `value`.

### 4–5. Validation and blur vs submit?
Validate required/type/range/business rules on client for usability and always on server for security. Validate on blur for timely feedback and on submit for completeness. Avoid showing errors before the user has had a chance to interact.

### 6. Server-side validation errors?
Map server field errors to corresponding controls, show a form-level message for general failures, preserve user input, and provide accessible error descriptions.

### 7. Dependent fields?
Derive options/validity from parent selection, reset dependent values when the parent changes, and fetch dependent options with cancellation/loading states.

### 8. Multi-step form?
Model current step, validate fields for the current step, persist draft values, allow back navigation, validate all data on final submit, and make step changes accessible.

### 9. Prevent duplicate submit?
Track pending state, disable submit, guard against repeat calls, and enforce idempotency on the server for critical operations.

### 10. File uploads/progress?
Validate file type/size, use FormData, track upload progress (often via XHR or an upload client that supports progress), support cancellation/retry, and handle server errors. Never trust client validation alone.

### 11. Large form optimization?
Use uncontrolled inputs or React Hook Form where suitable, isolate field components, subscribe only to needed fields, avoid one giant state update on every keystroke, and validate selectively.

### 12. Native vs Formik vs React Hook Form?
Native forms provide browser behavior with minimal dependencies. Formik uses controlled-style state management and a mature form abstraction. React Hook Form uses refs/subscriptions to minimize rerenders and integrates with schema validators. Pick based on team familiarity, form complexity, and measured performance.

### 13. React 19 Actions and form Hooks?
Actions can manage async form submission and pending/result states; `useActionState` handles action result state, `useFormStatus` reads parent form pending status, and `useOptimistic` supports immediate UI. Framework support matters for server actions.

### 14. Accessible forms?
Associate labels with controls, use fieldsets/legends for groups, identify errors in text, use `aria-describedby` appropriately, manage focus after failed submission, preserve keyboard navigation, and do not rely on color alone.

---

# 9. Routing

### 1. Client-side routing?
Changing the displayed view based on URL without a full document reload, while keeping browser history and deep links working.

### 2. How React Router works?
It matches the current location to route definitions and renders the corresponding route elements. Navigation updates history and triggers a route render.

### 3. BrowserRouter vs HashRouter?
BrowserRouter uses clean path URLs and requires server fallback to the app for unknown paths. HashRouter stores the route after `#`, which avoids server rewrite configuration but produces less clean URLs.

### 4. Nested routes?
Child routes render within a parent layout through an outlet, allowing shared navigation/layout and nested pages.

### 5. Dynamic params?
Path segments such as `/users/:userId`; read them with route params hooks and validate before using.

### 6. Programmatic navigation?
Use the router's navigation hook (e.g. `useNavigate`) after a user action or successful operation. Prefer links for ordinary navigation.

### 7. Link vs NavLink?
Both navigate without full reload. NavLink additionally exposes active/pending state for styling active navigation.

### 8–9. Protected and role-based routes?
Use authentication state to decide whether to render, redirect, or show a forbidden page. Role-based UI can hide inaccessible routes, but server APIs must independently enforce authorization.

### 10. Preserve query params?
Use URLSearchParams or router location utilities to read and update parameters while retaining unrelated keys.

### 11. Lazy routes?
Use dynamic imports with lazy route modules or `React.lazy` and Suspense; provide route-level loading UI and error handling.

### 12. Not-found route?
Add a catch-all route (e.g. `path="*"`) and render a 404 page.

### 13. Prevent unauthorized page access?
Check auth and permissions in the route/UI for navigation experience, and enforce authorization on the server for every protected API/resource. Client-side checks are not security boundaries.

### 14. Route error boundaries?
Use the router's route error element/boundary to catch loader/action/render errors and show a scoped fallback with retry/navigation options.

### 15. Large-app routing design?
Group routes by feature/layout, lazy-load route modules, centralize auth/permission policies, use typed route params where possible, handle 404/error boundaries, and keep URL state shareable.

---

# 10. Component Lifecycle and Class Components

### 1. Lifecycle phases?
Mounting, updating, and unmounting. Error handling has additional lifecycle methods. Modern React function components use Hooks for synchronization.

### 2. `constructor`, `render`, `componentDidMount`?
Constructor initializes state/bindings. `render` returns the element tree and must be pure. `componentDidMount` runs after mount and is used for subscriptions, imperative integrations, or initial requests (with cleanup in unmount).

### 3. `componentDidUpdate`?
Runs after an update. Compare previous props/state before performing conditional synchronization to avoid loops.

### 4. `componentWillUnmount`?
Runs before removal; clean up subscriptions, timers, listeners, and external resources.

### 5. `shouldComponentUpdate`?
Can prevent a class component update when it returns false. `PureComponent` provides shallow prop/state comparison. Incorrect comparisons can cause stale UI.

### 6. `getDerivedStateFromProps`?
A static method that derives state from props before rendering. It is rarely needed; derived state often creates duplicated sources of truth.

### 7. `getSnapshotBeforeUpdate`?
Reads DOM information (e.g. scroll position) immediately before React applies updates; its return value is passed to `componentDidUpdate`.

### 8. Error boundary?
A component that catches errors during descendant rendering/lifecycle and displays fallback UI. Class boundaries use `getDerivedStateFromError` and optionally `componentDidCatch`.

### 9. Can built-in Hooks alone create an error boundary?
No. React currently uses class lifecycle methods for built-in error boundary implementation. A library can provide a boundary wrapper.

### 10. Lifecycle methods vs Hooks?
`componentDidMount`/`componentDidUpdate`/`componentWillUnmount` often map to effect setup/cleanup, but the mapping is conceptual, not one-to-one. Separate effects by synchronization concern.

### 11. Why isn't `useEffect` an exact replacement?
Effect timing and dependency semantics differ; `getSnapshotBeforeUpdate` needs pre-mutation DOM access, error boundaries are separate, and not every lifecycle method represents one external synchronization process.

### 12. Migrate class to function?
Move state to `useState`/`useReducer`, lifecycle synchronization into focused effects, instance fields into refs where appropriate, methods into callbacks/helpers, and error handling into an error boundary. Test behavior and cleanup carefully.

---

# 11. Error Handling, Security, and Accessibility

### 1–2. Error boundaries and what they don't catch?
They catch descendant render/lifecycle/constructor errors in their boundary scope. They do not generally catch event-handler errors, asynchronous callback errors, server-rendering errors, or errors thrown by the boundary itself. Handle async/event errors explicitly.

### 3. Async event handler errors?
Use `try/catch` around awaited operations and update error state or call a centralized error reporter. Error boundaries do not automatically catch rejected promises from event handlers.

### 4. Global error strategy?
Use route/page boundaries, API error normalization, user-friendly fallbacks, centralized logging/telemetry, correlation IDs, retry strategies, and clear ownership. Avoid exposing internal stack traces to users.

### 5–8. XSS and `dangerouslySetInnerHTML`?
Cross-site scripting occurs when untrusted content executes as script in another user's browser. React escapes text by default, but raw HTML insertion, unsafe URL handling, and unsafe third-party integrations can introduce XSS. Sanitize HTML with a trusted sanitizer and enforce a Content Security Policy. Never insert untrusted HTML directly.

### 9–10. Where store auth tokens? Cookies vs browser storage?
A common architecture uses Secure, HttpOnly, SameSite cookies for refresh/session credentials, with access tokens handled according to threat model. HttpOnly cookies are inaccessible to JavaScript, reducing token theft via XSS, but cookies require CSRF defenses. localStorage is accessible to injected JavaScript, so XSS can steal tokens. There is no universal answer; use short lifetimes, rotation, secure transport, CSP, and server-side controls.

### 11. CSRF?
Cross-Site Request Forgery tricks a browser into sending an authenticated request to a site. Mitigate with SameSite cookies, CSRF tokens/origin checks, and appropriate method semantics.

### 12. CORS and authentication?
CORS is a browser-enforced cross-origin access policy controlled by server response headers. It is not authentication or authorization.

### 13–14. Role-based UI and hiding buttons?
Use permissions to shape the UI for usability, but always enforce authorization in the backend. Hiding a button does not stop a user from calling an API directly.

### 15–16. Semantic HTML and ARIA?
Semantic elements communicate meaning and built-in behavior (`button`, `nav`, `main`, `form`). ARIA adds accessibility semantics when native HTML is insufficient. Prefer native semantic HTML first; incorrect ARIA can make accessibility worse.

### 17. Accessible modal?
Use dialog semantics, accessible name, focus trap, initial focus, Escape handling where appropriate, background interaction management, restore focus to trigger, and test with keyboard/screen reader.

### 18. Keyboard navigation?
Use native controls, logical tab order, visible focus, correct keyboard interaction patterns, and avoid custom clickable divs without keyboard support.

### 19. Focus after navigation/dialog?
Move focus to the page heading or dialog's initial focus target as appropriate, and restore focus to the invoking element when closing a modal. Avoid unexpected focus jumps.

### 20. Test accessibility?
Automated checks (axe or similar), keyboard-only testing, screen-reader testing, zoom/reflow, contrast checks, and manual review of forms/dialogs/announcements.

---

# 12. Testing

### 1–2. Test types?
Unit tests isolate functions/components. Integration tests verify components and dependencies working together. End-to-end tests exercise the application through a real browser and backend-like environment.

### 3. Jest?
A JavaScript testing framework providing test runner, assertions, mocking, coverage, and snapshot capabilities. Modern projects may also use Vitest.

### 4–5. React Testing Library?
A testing library that encourages querying and interacting with UI as users do, rather than inspecting implementation details. It helps create tests resilient to refactoring.

### 6. `getBy`, `queryBy`, `findBy`?
`getBy` returns immediately or throws if absent; `queryBy` returns null if absent; `findBy` returns a Promise that waits for an element to appear.

### 7. `userEvent`?
Simulates realistic user interactions (typing, clicking, tabbing) with event sequences closer to browser behavior than dispatching one low-level event.

### 8–9. Test data-fetching component/mock API?
Render component, mock network using MSW or a controlled fetch mock, assert loading, success, and error UI. Prefer mocking at the network boundary to keep component behavior realistic.

### 10. Test custom Hooks?
Use a small test component or a Hook testing utility; render, trigger updates, and assert observable behavior. Prefer testing through consuming components when possible.

### 11. Test Context?
Render the component under the real provider with test values and assert user-visible output.

### 12. Test Redux components?
Create a fresh test store per test, render with Provider, dispatch through user interactions, and assert visible state. Avoid sharing mutable store state between tests.

### 13. Loading/success/error states?
Mock pending/success/failure responses and assert appropriate status messages, data, retry controls, and accessibility semantics.

### 14. Debounced input?
Use fake timers, type input, assert no request before the delay, advance timers, and assert the expected request/result. Restore timers after each test.

### 15. Test `useTransition`?
Test user-visible behavior and pending UI where deterministic. Avoid depending on internal scheduler timing; use integration tests and assertions that reflect the contract.

### 16. Snapshot testing limitations?
Snapshots can detect broad markup changes but often produce noisy updates and do not prove behavior/accessibility. Use sparingly for stable output; prefer interaction assertions.

### 17. Reduce flaky tests?
Avoid arbitrary sleeps, use async queries/waitFor, isolate data, reset mocks, control time/network, avoid test-order dependencies, use stable selectors, and wait for meaningful conditions.

### 18. Playwright vs unit tests?
Use Playwright for critical user journeys, browser navigation, authentication flows, cross-browser behavior, responsive layout, and integration across real components/services. Unit tests are faster for pure logic and component details.

### 19. Responsive tests?
Test key viewport sizes, touch/keyboard behavior, layout overflow, menus/dialogs, and device emulation. Combine visual checks with functional tests.

### 20. CI/CD testing?
Run lint, type-check, unit/integration tests, build, and selected E2E tests in CI. Use deterministic test data, parallelize safely, publish reports, and gate releases on critical failures.

---

# 13. TypeScript with React

### 1. Why TypeScript with React?
It provides typed component contracts, safer props/state/events, better refactoring and editor support, and catches many errors at compile time. It does not validate runtime API data.

### 2–3. Type props; type vs interface?
```tsx
type UserCardProps = { name: string; age?: number; onSelect: (id: string) => void };
function UserCard({ name, age, onSelect }: UserCardProps) { /* ... */ }
```
`interface` is extendable and supports declaration merging; `type` can represent unions, tuples, primitives, mapped/conditional types, and object aliases.

### 4. Optional props/defaults?
Use `?` and defaults during destructuring:
```tsx
type Props = { size?: "sm" | "lg" };
function Button({ size = "sm" }: Props) { /* ... */ }
```

### 5. Type children?
Use `React.ReactNode` for renderable content or `React.PropsWithChildren<Props>`. Use a narrower type when only a specific element/component is allowed.

### 6. Type `useState`?
Inference works for non-null initial values. Specify a union for nullable or complex state:
```tsx
const [user, setUser] = useState<User | null>(null);
```

### 7. Type `useRef`?
For DOM:
```tsx
const inputRef = useRef<HTMLInputElement>(null);
```
For mutable values, use the appropriate type and initial value. React 19 ref props can be typed as `React.Ref<T>` or the suitable ref type.

### 8–10. Event handlers?
```tsx
const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {};
const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {};
const onSubmit = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); };
```
`ChangeEvent` models form value changes; `MouseEvent` models mouse interactions. Use the element generic to type `currentTarget`.

### 11. Generic reusable component?
```tsx
type TableProps<T> = {
  rows: T[];
  getKey: (row: T) => string;
  renderRow: (row: T) => React.ReactNode;
};
function Table<T>({ rows, getKey, renderRow }: TableProps<T>) {
  return <>{rows.map(row => <div key={getKey(row)}>{renderRow(row)}</div>)}</>;
}
```

### 12. Type a custom Hook?
Type its arguments and return value; let TypeScript infer simple tuples/objects or use explicit return types for public APIs:
```tsx
function useToggle(initial = false): [boolean, () => void] {
  const [value, setValue] = useState(initial);
  return [value, () => setValue(v => !v)];
}
```

### 13. Safe Context?
Use `createContext<Value | undefined>(undefined)` and a custom Hook that throws if called outside the provider. This avoids unsafe non-null assertions.

### 14. Type reducer?
Use a discriminated union for actions:
```ts
type Action = { type: "add"; value: number } | { type: "reset" };
```
Switch on `action.type`; use `never` for exhaustiveness.

### 15. API response types?
Define DTO types and validate network data at runtime (e.g. schema library/type guard). `response.json() as User` is only an assertion.

### 16. Discriminated unions for UI?
Model mutually exclusive states:
```ts
type State<T> =
 | { status: "loading" }
 | { status: "success"; data: T }
 | { status: "error"; message: string };
```
This avoids impossible combinations such as `loading=true` and `error` simultaneously unless explicitly modeled.

### 17. Polymorphic components?
A polymorphic component accepts an `as` prop and inherits props of the selected element/component. Type it with generics and `ComponentPropsWithoutRef`/`ComponentPropsWithRef`, carefully omitting conflicting props. This is advanced and can become hard to maintain; prefer simpler composition if possible.

### 18. Avoid `any`?
Use inferred types, domain interfaces, generics, `unknown` at external boundaries, type guards, and utility types. If an escape hatch is unavoidable, isolate and document it.

### 19. Refs passed between components?
Type the ref to the underlying DOM/API type. In pre-19 components use `forwardRef`; in React 19, accept `ref` as a prop where supported. Expose only necessary imperative methods using `useImperativeHandle`.

### 20. Common TS React mistakes?
Overusing `any`, asserting unvalidated API data, non-null assertions, incorrect event element types, overly broad component types, wrong children types, unstable keys, incorrect nullable state, and complex generic abstractions with little value.

---

# 14. Advanced React Architecture

### 1–2. Structure large app; feature-based folders?
Organize around business features/domains rather than only technical file types. A feature owns its UI, hooks, API calls, types, and tests; shared components/utilities live in clearly governed shared modules. Keep dependency direction clear.

### 3. Container/presentational pattern?
Container components handle data/state/orchestration; presentational components render props. It can clarify separation, but modern custom Hooks and composition often achieve the same without rigid layers.

### 4. Compound components?
A group of components share implicit state/context and are composed by the consumer, e.g. `<Tabs><Tabs.List>...`. It creates flexible APIs but needs clear accessibility and state ownership.

### 5. Render props?
A component receives a function prop that returns UI, allowing behavior to be shared while the consumer controls rendering. Custom Hooks often replace this pattern for logic reuse.

### 6. HOC?
A function that takes a component and returns an enhanced component. It can add cross-cutting behavior but may create wrapper nesting, prop collisions, and debugging complexity.

### 7. HOC vs render props vs custom Hooks?
HOCs compose components, render props pass behavior through a render callback, and custom Hooks share logic directly within function components. For new function-component code, custom Hooks are usually simplest; HOCs/render props remain useful for compatibility or specific composition APIs.

### 8. Dependency inversion?
High-level business logic depends on abstractions rather than concrete infrastructure. For example, a feature uses a `UserApi` interface injected by the app, so it can be tested or use another implementation.

### 9–10. Design system and shared components?
Create accessible, documented primitives and design tokens; define variants and API conventions; use Storybook/visual tests; version packages; establish ownership and deprecation policy; avoid leaking application-specific logic into shared UI.

### 11–13. Micro-frontends and trade-offs?
Micro-frontends split a frontend into independently developed/deployed parts, often by business domain. Choose them when team autonomy/release independence outweighs integration cost. Disadvantages include duplicated dependencies, inconsistent UX, shared auth/state complexity, performance overhead, and debugging/deployment complexity.

### 14. Share auth/state across micro-frontends?
Prefer explicit contracts/events and a host-owned authentication/session interface. Avoid hidden shared mutable global state. Define token handling and ownership carefully; never let each micro-frontend invent its own incompatible auth lifecycle.

### 15. Module Federation?
A bundler/runtime mechanism (commonly Webpack, with other ecosystem implementations) that lets separately built applications expose and consume modules at runtime. It requires versioning, shared dependency policy, failure handling, and compatibility planning.

### 16. Version conflicts?
Define singleton/shared dependency policy for framework packages, compatible version ranges, contract tests, independent deployment validation, and fallback behavior if a remote fails. Avoid assuming all teams deploy simultaneously.

### 17. Scalable API layer?
Centralize base URL, auth, headers, serialization, error normalization, retries/timeouts, cancellation, tracing, and runtime response validation. Keep feature-specific endpoint functions close to the feature; use server-state cache where suitable.

### 18. Separate business logic from UI?
Move domain rules and orchestration into services/hooks/use cases; keep components focused on presentation and user interaction. Inject dependencies for testability.

### 19. Feature flags?
Use a central flag service/config with typed keys, default values, user/tenant targeting, gradual rollout, and cleanup dates. Do not treat frontend flags as security controls.

### 20. Environment config?
Validate required environment variables at startup/build, distinguish public client config from server secrets, and avoid embedding secrets in frontend bundles.

### 21. Logging/monitoring?
Use structured logs, error tracking, performance monitoring, route/user correlation IDs (without sensitive data), and source maps. Establish privacy and retention policies.

### 22. Error/fallback strategy?
Combine route boundaries, widget boundaries, API error handling, retries where safe, offline/empty states, and observability. A single global boundary should not make every part of the app disappear for one widget failure.

### 23. Backward compatibility in shared components?
Use semantic versioning, additive changes, deprecation warnings, migration guides, visual/contract tests, and gradual rollout. Avoid changing defaults silently.

### 24. Incremental legacy migration?
Map routes/features and dependencies, add tests around current behavior, define target conventions, migrate one slice at a time, use adapters, track technical debt, and avoid a risky big-bang rewrite.

### 25. Review code quality?
Review correctness, accessibility, security, performance evidence, API contracts, state ownership, test quality, error handling, and maintainability. Use automated lint/type/test gates and shared examples.

---

# 15. Server-Side Rendering and Modern React Frameworks

### 1–4. SSR, SSG, CSR comparison?
CSR renders primarily in the browser after JS loads. SSR generates HTML on the server per request (or through dynamic rendering). SSG generates HTML ahead of time at build time. SSR/SSG can improve initial content and SEO; CSR can simplify highly interactive apps. Hybrid frameworks combine strategies.

### 5. Hydration?
Attaching React's event handling and component behavior to server-rendered HTML in the browser.

### 6. Hydration mismatches?
Server and client render different initial markup due to time/random values, locale/timezone, browser-only APIs, different data, invalid HTML nesting, or inconsistent feature flags. Make initial rendering deterministic and move browser-only work to client effects where appropriate.

### 7–8. Streaming SSR/selective hydration?
Streaming sends HTML progressively as sections are ready. Selective hydration allows parts to become interactive independently, prioritizing user interaction and ready content.

### 9. React Server Components (RSC)?
A React architecture where some components render on the server and their output is sent to the client without shipping their component implementation as client JavaScript. RSC is a framework/build-system integration, not simply traditional SSR.

### 10. Server vs Client Components?
Server Components run on the server, can access server-side resources, and cannot use client-only state/effect Hooks. Client Components are included in the client bundle and can use state, effects, event handlers, and browser APIs. Client Components can still be pre-rendered to HTML by a framework.

### 11. Can Server Components use `useState`/`useEffect`?
No. They are not interactive client components and cannot use those client Hooks. Put interactive behavior in a Client Component.

### 12. `'use client'`?
A directive marking a module and its dependency subtree as a client-component entry boundary in frameworks supporting RSC. It enables client-side interactivity and Hooks.

### 13. Does `'use client'` mean never server-rendered?
No. In frameworks such as Next.js, Client Components can be pre-rendered to HTML on the server for the initial page and then hydrated on the client.

### 14. How RSC reduces client JS?
Server Component implementation code stays on the server; only rendered output and required Client Component references are sent. Server-only data libraries need not be bundled into the browser.

### 15. RSC limitations?
Framework/tooling complexity, serialization constraints between server/client, no client Hooks in Server Components, careful data/security boundaries, and debugging complexity. Do not pass secrets or non-serializable values across boundaries.

### 16. Pass data Server to Client Component?
Pass serializable props from a Server Component to a Client Component. Use framework-supported server actions or APIs for mutations; avoid sending server-only objects/secrets.

### 17. React vs Next.js?
React is a UI library. Next.js is a React framework providing routing, server/client component integration, rendering modes, data-loading conventions, and deployment features.

### 18. SSR vs client data fetching?
Use SSR/server data loading for content needed on initial response, SEO, authorization-protected server access, or reduced client waterfalls. Use client fetching for highly interactive/refreshed data and user-triggered queries. Often combine both.

### 19. Authentication in SSR?
Read session/cookies on the server, validate credentials server-side, authorize data access on every request, avoid leaking secrets into props, and use secure cookie settings. Client UI checks are not authorization.

### 20. SEO?
Ensure meaningful server-rendered/prerendered content where appropriate, metadata/canonical URLs, semantic HTML, fast loading, accessible links, structured data when suitable, and correct status codes. CSR can be indexed, but rendering strategy should match SEO needs.

---

# 16. Hands-on Coding Questions — Beginner

The following snippets are compact interview-ready examples. Add styling, accessibility, validation, and tests when asked for production quality.

### 1. Counter
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return <div>
    <button onClick={() => setCount(c => c - 1)}>-</button>
    <output>{count}</output>
    <button onClick={() => setCount(c => c + 1)}>+</button>
  </div>;
}
```

### 2. Show/hide password
```jsx
function PasswordInput() {
  const [visible, setVisible] = useState(false);
  return <label>Password
    <input type={visible ? "text" : "password"} />
    <button type="button" onClick={() => setVisible(v => !v)}
      aria-pressed={visible}>{visible ? "Hide" : "Show"}</button>
  </label>;
}
```

### 3. Toggle
```jsx
function Toggle() {
  const [on, setOn] = useState(false);
  return <button aria-pressed={on} onClick={() => setOn(v => !v)}>
    {on ? "On" : "Off"}
  </button>;
}
```

### 4. Render users
```jsx
function Users({ users }) {
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

### 5. Add/remove items
```jsx
function Items() {
  const [items, setItems] = useState([]);
  const add = () => setItems(xs => [...xs, { id: crypto.randomUUID(), name: "New" }]);
  const remove = id => setItems(xs => xs.filter(x => x.id !== id));
  return <><button onClick={add}>Add</button>
    {items.map(x => <div key={x.id}>{x.name}
      <button onClick={() => remove(x.id)}>Remove</button></div>)}</>;
}
```

### 6. Todo app
```jsx
function TodoApp() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  function add(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setTodos(xs => [...xs, { id: crypto.randomUUID(), text: value, done: false }]);
    setText("");
  }
  function toggle(id) {
    setTodos(xs => xs.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }
  return <><form onSubmit={add}>
    <input value={text} onChange={e => setText(e.target.value)} />
    <button>Add</button>
  </form>
  <ul>{todos.map(t => <li key={t.id}>
    <label><input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
      {t.text}</label>
  </li>)}</ul></>;
}
```

### 7. Controlled input
```jsx
function NameInput() {
  const [name, setName] = useState("");
  return <input value={name} onChange={e => setName(e.target.value)} />;
}
```

### 8. Textarea character counter
```jsx
function Bio() {
  const [bio, setBio] = useState("");
  const max = 200;
  return <><textarea maxLength={max} value={bio}
    onChange={e => setBio(e.target.value)} />
    <p>{bio.length}/{max}</p></>;
}
```

### 9. Dropdown closes after selection
```jsx
function Dropdown({ options }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  return <div>
    <button aria-expanded={open} onClick={() => setOpen(v => !v)}>
      {selected || "Choose"}
    </button>
    {open && <ul>{options.map(option => <li key={option}>
      <button onClick={() => { setSelected(option); setOpen(false); }}>
        {option}
      </button>
    </li>)}</ul>}
  </div>;
}
```
For production, add outside-click/Escape handling and complete keyboard/menu semantics.

### 10. Loading/error/success
```jsx
function Results({ status, data, error }) {
  if (status === "loading") return <p role="status">Loading…</p>;
  if (status === "error") return <p role="alert">{error}</p>;
  return <ul>{data.map(x => <li key={x.id}>{x.name}</li>)}</ul>;
}
```

### 11. Reusable Button
```jsx
function Button({ children, variant = "primary", ...props }) {
  return <button className={`button button--${variant}`} {...props}>
    {children}
  </button>;
}
```

### 12. Parent-child communication
```jsx
function Parent() {
  const [message, setMessage] = useState("");
  return <><p>{message}</p>
    <Child onSend={setMessage} /></>;
}
function Child({ onSend }) {
  return <button onClick={() => onSend("Hello from child")}>Send</button>;
}
```

### 13. Employee search
```jsx
function EmployeeSearch({ employees }) {
  const [query, setQuery] = useState("");
  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(query.toLowerCase())
  );
  return <><input value={query} onChange={e => setQuery(e.target.value)} />
    {filtered.map(e => <p key={e.id}>{e.name}</p>)}</>;
}
```

### 14. Sort table by name/salary
```jsx
function EmployeeTable({ employees }) {
  const [sort, setSort] = useState({ key: "name", direction: "asc" });
  const sorted = [...employees].sort((a, b) => {
    const result = typeof a[sort.key] === "number"
      ? a[sort.key] - b[sort.key]
      : String(a[sort.key]).localeCompare(String(b[sort.key]));
    return sort.direction === "asc" ? result : -result;
  });
  function change(key) {
    setSort(s => ({ key, direction: s.key === key && s.direction === "asc" ? "desc" : "asc" }));
  }
  return <table><thead><tr>
    <th><button onClick={() => change("name")}>Name</button></th>
    <th><button onClick={() => change("salary")}>Salary</button></th>
  </tr></thead><tbody>{sorted.map(e => <tr key={e.id}>
    <td>{e.name}</td><td>{e.salary}</td>
  </tr>)}</tbody></table>;
}
```

### 15. Static pagination
```jsx
function Pagination({ items, pageSize = 10 }) {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(items.length / pageSize);
  const visible = items.slice(page * pageSize, (page + 1) * pageSize);
  return <><ul>{visible.map(x => <li key={x.id}>{x.name}</li>)}</ul>
    <button disabled={page === 0} onClick={() => setPage(p => p - 1)}>Prev</button>
    <span>{page + 1} / {Math.max(1, pageCount)}</span>
    <button disabled={page >= pageCount - 1} onClick={() => setPage(p => p + 1)}>Next</button>
  </>;
}
```

---

# 17. Hands-on Coding Questions — Hooks

### 1. `useDebounce`
```jsx
function useDebounce(value, delay = 300) {
  const [result, setResult] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setResult(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return result;
}
```

### 2. `useThrottle`
```jsx
function useThrottle(value, delay = 300) {
  const [throttled, setThrottled] = useState(value);
  const lastRun = useRef(0);
  useEffect(() => {
    const remaining = delay - (Date.now() - lastRun.current);
    const id = setTimeout(() => {
      lastRun.current = Date.now();
      setThrottled(value);
    }, Math.max(0, remaining));
    return () => clearTimeout(id);
  }, [value, delay]);
  return throttled;
}
```
Discuss leading/trailing behavior; production throttle implementations should specify both.

### 3. `usePrevious`
```jsx
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => { ref.current = value; }, [value]);
  return ref.current;
}
```

### 4. `useLocalStorage`
```jsx
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? initialValue : JSON.parse(raw);
    } catch {
      return initialValue;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
  }, [key, value]);
  return [value, setValue];
}
```
For SSR, access `localStorage` only in the browser; account for storage events and schema/version changes.

### 5. `useToggle`
```jsx
function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue(v => !v), []);
  return [value, toggle, setValue];
}
```

### 6 & 9. `useOutsideClick` / `useOnClickOutside`
```jsx
function useOutsideClick(ref, onOutside) {
  useEffect(() => {
    function handle(event) {
      if (ref.current && !ref.current.contains(event.target)) onOutside(event);
    }
    document.addEventListener("pointerdown", handle);
    return () => document.removeEventListener("pointerdown", handle);
  }, [ref, onOutside]);
}
```
Stabilize `onOutside` or store the latest callback in a ref if needed.

### 7. `useWindowSize`
```jsx
function useWindowSize() {
  const getSize = () => ({ width: window.innerWidth, height: window.innerHeight });
  const [size, setSize] = useState(getSize);
  useEffect(() => {
    const update = () => setSize(getSize());
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return size;
}
```
For SSR, initialize safely and use `ResizeObserver` when measuring a specific element.

### 8. `useFetch`
```jsx
function useFetch(url) {
  const [state, setState] = useState({ status: "loading", data: null, error: null });
  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading", data: null, error: null });
    fetch(url, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(data => setState({ status: "success", data, error: null }))
      .catch(error => {
        if (error.name !== "AbortError") setState({ status: "error", data: null, error });
      });
    return () => controller.abort();
  }, [url]);
  return state;
}
```
For production use caching, runtime validation, retries, deduplication, and race handling or a query library.

### 10. `useOnlineStatus`
```jsx
function useOnlineStatus() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}
```
`navigator.onLine` is only a hint; it does not prove the backend is reachable.

### 11. Timer with `useEffect` and `useRef`
```jsx
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);
  useEffect(() => {
    timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, []);
  return <p>{seconds}</p>;
}
```

### 12. Stopwatch
```jsx
function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const start = Date.now() - elapsed;
    const id = setInterval(() => setElapsed(Date.now() - start), 100);
    return () => clearInterval(id);
  }, [running]);
  return <><p>{(elapsed / 1000).toFixed(1)}s</p>
    <button onClick={() => setRunning(v => !v)}>{running ? "Pause" : "Start"}</button>
    <button onClick={() => { setRunning(false); setElapsed(0); }}>Reset</button></>;
}
```
For precision, calculate elapsed time from timestamps rather than counting interval ticks.

### 13. Interval Hook with latest callback
```jsx
function useInterval(callback, delay) {
  const savedCallback = useRef(callback);
  useEffect(() => { savedCallback.current = callback; }, [callback]);
  useEffect(() => {
    if (delay == null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}
```

### 14. Form Hook
```jsx
function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  function handleChange(e) {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
  }
  function handleSubmit(onValid) {
    return e => {
      e.preventDefault();
      const nextErrors = validate(values);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length === 0) onValid(values);
    };
  }
  return { values, errors, handleChange, handleSubmit };
}
```
A real Hook also needs touched state, reset, async validation, field-level subscriptions, and accessibility support.

### 15. Is `useIsMounted` needed?
Usually not. Instead, cancel/clean up the underlying operation (AbortController, subscription cleanup). A mounted flag can hide lifecycle problems and is not a general memory-leak fix.

### 16. Sync state with URL query string
Use `URLSearchParams` and `history.replaceState`/router navigation; subscribe to `popstate` to handle back/forward. Prefer the router's search-param API in routed applications.

### 17. Cancel in-flight request
Use `AbortController` in effect cleanup, pass `signal` to fetch, and ignore only expected abort errors.

### 18. Keyboard shortcuts
Add a `keydown` listener in an effect, check modifiers/target (avoid hijacking text input), invoke callback, and remove listener on cleanup. Ensure shortcuts are accessible and documented.

### 19. Modal Hook
A Hook can manage open/close state and return callbacks/ref, but the modal component must implement dialog semantics, focus trap, Escape behavior, focus restoration, and portal behavior. Prefer a proven accessible dialog primitive for production.

### 20. Previous route/tab
Store the prior route/tab in a ref or router-aware store and update it when location changes. Avoid writing state that can be derived from router history unless the product needs it.

---

# 18. Hands-on Coding — React 18 and 19

### 1–2. Search with `useDeferredValue`
```jsx
function SearchPage({ items }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(
    () => items.filter(item => item.name.toLowerCase().includes(deferredQuery.toLowerCase())),
    [items, deferredQuery]
  );
  const stale = query !== deferredQuery;
  return <>
    <input value={query} onChange={e => setQuery(e.target.value)} />
    <div aria-busy={stale}>{results.map(x => <p key={x.id}>{x.name}</p>)}</div>
  </>;
}
```
Memoization is optional and should be measured. The important part is deferring the expensive consumer, not the controlled input.

### 3, 5–6. Tab switcher with transition
```jsx
function Tabs({ tabs }) {
  const [tab, setTab] = useState("home");
  const [isPending, startTransition] = useTransition();
  function select(next) {
    startTransition(() => setTab(next));
  }
  return <>
    <nav>{tabs.map(t => <button key={t.id} onClick={() => select(t.id)}>{t.label}</button>)}</nav>
    {isPending && <span role="status">Updating…</span>}
    <ExpensiveTab id={tab} />
  </>;
}
```

### 4. Debounce vs deferred search
Debounce delays work until typing pauses and is useful for network calls. `useDeferredValue` lets React prioritize rendering and keep input responsive but does not inherently reduce request count. Use debounce for API traffic and deferred rendering for expensive UI, if needed.

### 7. Suspense with lazy component
```jsx
const Reports = React.lazy(() => import("./Reports"));
function App() {
  return <Suspense fallback={<p>Loading reports…</p>}><Reports /></Suspense>;
}
```

### 8. Route-level lazy loading
Define route modules using dynamic imports and the router's lazy route support or wrap route elements with `React.lazy`/Suspense. Add route error boundaries and loading states.

### 9–10. React 19 Action and `useActionState`
```jsx
async function saveName(previousState, formData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Name is required" };
  // await API call
  return { success: true, name };
}
function NameForm() {
  const [state, action, pending] = useActionState(saveName, {});
  return <form action={action}>
    <input name="name" />
    <button disabled={pending}>{pending ? "Saving…" : "Save"}</button>
    {state.error && <p role="alert">{state.error}</p>}
  </form>;
}
```
The action above is client-side illustrative logic; server actions require framework support.

### 11. Submit button with `useFormStatus`
```jsx
function Submit() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Submitting…" : "Submit"}</button>;
}
function Form() {
  return <form action={async data => { await save(data); }}>
    <input name="email" />
    <Submit />
  </form>;
}
```

### 12–13. Optimistic like button and failure
```jsx
function LikeButton({ initialLikes, saveLike }) {
  const [likes, setLikes] = useState(initialLikes);
  const [optimisticLikes, addOptimistic] = useOptimistic(
    likes, (current, delta) => current + delta
  );
  async function action() {
    addOptimistic(1);
    try {
      const updated = await saveLike();
      setLikes(updated.likes);
    } catch {
      // Optimistic overlay ends; underlying likes remain unchanged.
      // Show an error/retry message in production.
    }
  }
  return <button onClick={action}>♥ {optimisticLikes}</button>;
}
```
In production, coordinate the optimistic update with an Action/transition and ensure server reconciliation, duplicate-click policy, and error feedback.

### 14. Read Promise with `use`
```jsx
function Data({ promise }) {
  const data = use(promise);
  return <pre>{JSON.stringify(data)}</pre>;
}
function Screen({ promise }) {
  return <Suspense fallback="Loading…"><Data promise={promise} /></Suspense>;
}
```
The Promise should be created/cached outside the render path by a supported data layer.

### 15. React 19 ref prop
```jsx
function TextInput({ ref, ...props }) {
  return <input ref={ref} {...props} />;
}
```
Use the appropriate React types for `ref` in TypeScript. Libraries supporting React 18 and earlier may still need `forwardRef`.

### 16. Which examples need framework/support?
Lazy components work with React's Suspense support. Suspense-based data fetching and `use` with server data generally need a compatible framework or resource/cache mechanism. React form Actions can run client-side, while server actions require framework/server integration.

---

# 19. Output Prediction and Debugging Questions

### 1–3. Multiple updates in one handler
```jsx
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);
```
All three use the same render snapshot, so the final value increases by one. With:
```jsx
setCount(c => c + 1);
setCount(c => c + 1);
setCount(c => c + 1);
```
the queued updaters run in sequence, increasing by three.

### 4–5. Effect with outdated value/missing dependency
An effect closes over values from the render that created it. If a used reactive value is omitted from dependencies, the effect may continue using an old value. Add the dependency or restructure the effect.

### 6. Interval uses initial state?
The interval callback was created once and captured the initial state. Use a functional updater (`setCount(c => c + 1)`) or a latest-callback ref.

### 7. Object dependency causes repeated effect?
A new object literal is created each render, so its reference changes and React sees a changed dependency. Move object creation inside the effect, depend on primitive fields, or memoize only when appropriate.

### 8. Infinite render loop?
Common causes: calling a state setter during render, effect updates a dependency every run, or an event handler is invoked during render. Move updates to events/effects and ensure effect dependencies/conditions are correct.

### 9. Child rerenders with parent?
By default React evaluates child components when parent renders. Use Profiler; use `memo` only if the child is expensive and props are stable; consider state colocation and composition first.

### 10. Memo child callback prop changes?
A new inline function is a new reference each render. If the child is memoized, it sees changed props. `useCallback` can stabilize the function when that provides a real benefit.

### 11. Input loses focus each keystroke?
Often the component is defined inside another component and recreated as a new component type, or the input is remounted due to changing key/conditional structure. Move component definition to module scope and use stable keys.

### 12. Wrong state after deleting list item with index keys?
React reuses DOM/component instances by index, so state can remain attached to the wrong record after a deletion. Use stable item IDs.

### 13. State resets between conditional components?
Changing component type, key, or tree position creates a new identity and resets local state. Keep the same identity or lift state if it must persist.

### 14. Why cleanup before next setup?
React must stop synchronization with old dependencies before starting synchronization with new ones, preventing overlapping subscriptions/timers/resources.

### 15. API updates after component no longer needs result?
The request was not cancelled or its result was not ignored. Use AbortController and/or request identity checks; also handle races when a newer request supersedes an older one.

### 16. Hydration mismatch?
Initial server and client markup differ. Check time/random values, locale, browser-only APIs, data snapshots, invalid nesting, and feature flags.

### 17. Double render in development?
Strict Mode intentionally re-renders and exercises effect setup/cleanup to expose impure rendering and missing cleanup. It is a development check.

### 18. Context rerenders many components?
A provider value changed by identity; all consumers of that context are notified. Split contexts, colocate state, stabilize values where useful, or use selector-based subscriptions.

### 19. Why `useMemo` not once forever?
It is a performance optimization and React may discard cached values in certain circumstances. Correctness must not depend on the cache.

### 20. Diagnose slow component?
Record with React Profiler, identify expensive commits/components, inspect props/state/context changes, then use browser Performance panel to find JS/layout/paint/network bottlenecks. Optimize the measured cause and compare results.

---

# 20. Scenario-Based Questions — Senior Developer

Use a structured response: **clarify impact → measure → identify root cause → propose options → trade-offs → rollout/monitoring**.

### 1. 20,000 records slow
Profile first; virtualize rows, paginate or query server-side, memoize expensive row work only when measured, keep stable keys, avoid broad state updates, and move expensive filtering to a worker/server if appropriate.

### 2. API on every keystroke
Debounce requests, cancel previous requests, cache by query, avoid stale-response races, show pending/empty/error states, and consider minimum query length. Use deferred rendering separately for expensive local results.

### 3. Five dashboard widgets
Use a server-state cache with independent query keys and cache policies. Each widget owns loading/error/empty UI; parallelize independent calls; use shared auth/error/tracing; consider partial rendering and Suspense boundaries if framework supports it.

### 4. Child rerenders each parent render
Use Profiler, inspect changed props and context, check new object/function references, move state closer to where used, and use `memo`/`useCallback` only if render cost justifies it.

### 5. Huge `useEffect`
Split effects by synchronization responsibility, move event-specific work to event handlers, derive values during render, extract custom Hooks, reduce dependencies by restructuring, and ensure cleanup. Avoid using effects as a general workflow engine.

### 6. Distant components share state
Choose Context for low-frequency shared values, Redux/Zustand for shared client state, or a server-state cache for remote data. Lift state only if the common ancestor is reasonable.

### 7. Global Context rerenders app
Split contexts by concern/frequency, colocate local state, memoize provider values where appropriate, use selectors/external store for high-frequency updates, and measure the result.

### 8. Slow request user navigates away
Use AbortController or query-library cancellation; cleanup on unmount/key change; avoid showing stale results; handle abort separately from real errors.

### 9. Stale data after filters change quickly
Cancel older requests and tag results with request/query identity. Only apply results matching the current query. Query libraries manage much of this when query keys are correct.

### 10. 100-field slow form
Use React Hook Form or uncontrolled inputs, isolate fields, subscribe to individual values, debounce expensive validation, validate only touched/current fields where appropriate, and profile custom field components.

### 11. Large bundle/poor initial load
Analyze bundle; route/component split; remove duplicate/large dependencies; lazy-load noncritical features; optimize images/fonts; use SSR/SSG where useful; cache assets; measure LCP/INP/CLS.

### 12. Production component crash
Use route/widget Error Boundaries, fallback/retry/navigation, log error and component stack, preserve unaffected application areas, and fix root cause with tests. Boundaries do not catch every async/event error.

### 13. New design system without breaking pages
Inventory components, define tokens and API contracts, build adapters, migrate feature-by-feature, use visual regression tests, document deprecations, and coordinate adoption with teams.

### 14. Inconsistent API/state patterns
Create a typed API client, query/cache conventions, error model, feature folder examples, lint rules, code templates, documentation, and migration plan. Allow justified exceptions with review.

### 15. Auth/authz in React
Use a secure server-managed session/token strategy, central auth state, route guards for UX, permission-aware UI, token refresh/expiry handling, and backend authorization on every protected resource.

### 16. Access-token expiry/refresh failures
Refresh through a secure mechanism, coordinate concurrent 401s so only one refresh runs, retry safe requests once, handle refresh failure by clearing session and redirecting, and prevent infinite retry loops.

### 17. Logout across tabs
Use `BroadcastChannel` or the `storage` event to broadcast logout, clear local session state in every tab, and invalidate server session. Do not broadcast secrets.

### 18. Multiple roles/menus
Represent permissions as capabilities/claims, derive menu visibility from a centralized policy, keep route checks consistent, and enforce all permissions server-side. Avoid scattered role-name comparisons.

### 19. Low-end devices/slow networks
Prioritize critical content, reduce JS/bundle, virtualize large content, optimize images, cache requests, minimize main-thread work, use progressive loading, avoid unnecessary animation, and test on representative devices/network throttling.

### 20. Performance regression after release
Compare release metrics and traces, segment by route/device/browser, identify changed bundles/components/API calls, use source maps and profiling, roll back or feature-flag if impact is severe, then add regression coverage.

### 21. Reusable server-side data table
Separate table presentation from data source. Define typed columns, sorting/filtering/page state, server query parameters, stable row keys, selection semantics, loading/error/empty states, virtualization, and accessible table controls.

### 22. Optimistic updates consistent with server
Snapshot old state, update optimistically, send mutation with idempotency where needed, reconcile server response, rollback on failure, invalidate/refetch related queries, and handle concurrent edits.

### 23. Monolith vs micro-frontends
Prefer a modular monolith for most teams until independent deployment/team autonomy is a real need. Micro-frontends add runtime integration, versioning, observability, auth, performance, and UX consistency costs.

### 24. Divide app among teams
Use domain-aligned ownership, stable APIs/contracts, shared design system, clear code ownership, CI quality gates, dependency direction, and integration testing. Avoid splitting purely by technical layers if it creates constant coordination.

### 25. Mentor misuse of effects/memoization
Teach render purity and state ownership; show event-driven vs synchronization effects; require complete dependencies; demonstrate profiling; remove unnecessary memoization; review one real example and explain trade-offs.

---

# 21. Practical Machine-Coding / Mini-Project Rounds

For every mini-project, explain data model, component boundaries, state ownership, API contract, accessibility, loading/error/empty states, testing, and performance.

### 1. Employee management CRUD
Model employee `{id,name,email,department}`. Build list/form/detail components; keep server data in query cache; use mutations for create/update/delete; validate input; handle optimistic or refetch updates; add search/pagination and tests.

### 2. Autocomplete with API, debounce, keyboard
Use controlled input, debounced query, abort stale requests, listbox/option ARIA roles, arrow navigation, Enter selection, Escape close, active-descendant, loading/error/empty states, and stable option IDs.

### 3. Reusable data table
Define generic column config and row key; implement sorting/filtering/pagination/selection; use server-side operations for large datasets; virtualize when needed; ensure semantic table markup and keyboard support.

### 4. Multi-step registration form
Use a typed form model, step state, per-step validation, persistent draft, back/next controls, review step, final server validation, duplicate-submit prevention, and accessible error summary.

### 5. Shopping cart
Model product/quantity; derive subtotal/tax/total rather than duplicating derived state; update quantities immutably; persist cart if required; validate stock/prices on server; do not trust client totals for payment.

### 6. Nested comments
Model comments by ID and parent ID or nested structure; render recursively with stable keys; handle reply/delete permissions; avoid deeply nested unbounded DOM; paginate/load replies for large threads.

### 7. File upload
Validate type/size, FormData, progress, cancel via AbortController/upload client, retry with idempotency or resumable protocol, show per-file status, and clean up object URLs. Server validates content too.

### 8. Notification system
Use a notification context/store with unique IDs, severity, timeout, dismiss action, pause on hover/focus, `aria-live` announcements, and bounded queue. Avoid announcing every transient update too aggressively.

### 9. Accessible modal
Use dialog semantics, portal, focus trap, initial focus, Escape, outside click policy, restore focus, prevent background interaction, and test keyboard/screen reader. Prefer a vetted primitive when possible.

### 10. Kanban board
Model columns/cards and order; implement drag/drop with keyboard alternative; persist reorder mutation; handle optimistic rollback; enforce permissions; keep stable IDs and avoid huge rerenders.

### 11. Dashboard with widgets and boundaries
Each widget has its own query, loading/error/empty states and Error Boundary. Lazy-load heavy charts; parallelize independent data; provide refresh and monitoring.

### 12. Role-based navigation
Define permission constants/types, derive nav items from policy, guard route UX, and enforce permissions on backend. Test each role.

### 13. Search with `useDeferredValue`
Keep input state urgent; pass deferred query to expensive filtering; show stale/pending indicator; debounce separately if network calls are involved.

### 14. Infinite scroll
Use cursor pagination, IntersectionObserver sentinel, query cache, deduplicate by ID, cancel stale requests, guard duplicate fetches, show loading/error/retry/end state, and provide accessible “Load more” fallback.

### 15. Custom Hook library
Define consistent APIs/types, SSR-safe behavior, cleanup, tests for edge cases, documentation/examples, semantic versioning, and avoid Hooks that wrap one trivial line without adding reusable behavior.

---

# 22. React 18 vs React 19 — Comparison Questions

### 1. Major differences?
React 18 introduced concurrent root, automatic batching, transitions, deferred values, and streaming/selective hydration. React 19 adds Actions, form Hooks, optimistic UI, `use`, ref-as-prop, and improved metadata/resource handling.

### 2. Form handling improvements?
Actions can be passed to form `action`; `useActionState` tracks action result/pending state; `useFormStatus` reads parent form status; `useOptimistic` provides optimistic UI.

### 3. `useTransition` vs `useActionState`?
`useTransition` marks updates as non-urgent and exposes pending transition status. `useActionState` manages state returned by an Action and its pending status, often for form/mutation workflows.

### 4. `useDeferredValue` vs `useOptimistic`?
`useDeferredValue` delays rendering a consumer of a changing value to preserve responsiveness. `useOptimistic` displays an anticipated state while a mutation is pending.

### 5. Ref change?
React 19 allows refs as props for function components, reducing the need for `forwardRef` in new components. Consider compatibility when supporting older React versions.

### 6. Compiler effect?
React Compiler can automatically memoize supported code at build time, reducing manual memoization needs. It is not a replacement for profiling or correct React code.

### 7. Suspense 18 vs newer capabilities?
React 18 established improved Suspense behavior with concurrent rendering, streaming SSR, and selective hydration. Newer React/framework capabilities expand integration with Actions, `use`, and Server Components; data fetching still depends on supported infrastructure.

### 8. Metadata/resource capabilities?
React 19 can manage document metadata and certain stylesheet/resource-hint elements rendered in component trees, reducing manual head management in supported environments.

### 9. Which 18 patterns simplified by 19?
Form submission/pending state can use Actions and form Hooks; optimistic mutation state can use `useOptimistic`; Promise reading can use `use` in supported contexts; ref forwarding can be simplified.

### 10. Safe production upgrade?
Review peer dependencies/framework support, upgrade in a branch, update React type packages, test Strict Mode and hydration, verify forms/ref behavior, run E2E/accessibility/performance tests, and release gradually with monitoring.

---

# 23. Questions You Should Be Able to Explain with Code

For each item below, know its purpose, a minimal implementation, real-world use, and limitation.

### `useState`
Stores local state and schedules a render when updated. Use functional updates when next state depends on previous state. It is not a mutable variable.

### `useEffect`
Synchronizes with external systems after commit. Always define dependencies and cleanup. Do not use it for values that can be calculated during render.

### `useRef`
Stores a stable mutable value or DOM ref without causing renders. Do not use it as hidden UI state.

### `useMemo`
Caches a calculated value as a performance optimization. Do not depend on cache persistence for correctness.

### `useCallback`
Caches function identity. Useful when referential stability matters to memoized children/dependencies; not required for every callback.

### `useContext`
Reads nearest provider value. Consumers rerender when context changes; split contexts when update patterns differ.

### `useReducer`
Centralizes complex state transitions in a pure reducer. Side effects belong outside reducer.

### `useLayoutEffect`
Runs after DOM mutations before paint. Use for layout measurement/visual correction; can block paint.

### `useImperativeHandle`
Exposes a controlled imperative API through a ref. Prefer declarative props unless imperative integration is necessary.

### `useId`
Generates stable accessibility IDs. Not for list keys.

### `useTransition`
Marks updates non-urgent and exposes pending status. Does not debounce network requests.

### `useDeferredValue`
Defers rendering with a stale value temporarily. Does not itself reduce API calls.

### `useSyncExternalStore`
Safely subscribes to external stores under concurrent rendering. Requires stable subscribe/snapshot contracts.

### `useActionState`
Manages action result state and pending state. Useful for form mutations.

### `useOptimistic`
Shows optimistic state while an Action is pending. Underlying state remains source of truth and failed actions should revert.

### `useFormStatus`
Reads nearest parent form status from a descendant. Must be called inside the form subtree.

### `React.memo`
Skips rendering when props compare equal. State/context changes can still render; custom comparison can be dangerous.

### `React.lazy`
Loads a component through dynamic import. Use Suspense fallback and error handling.

### Suspense
Coordinates fallback UI while supported resources/components are pending. It does not automatically suspend arbitrary effect-based fetching.

### Error boundaries
Catch descendant render/lifecycle errors and show fallback UI. They do not catch all event/async errors.

### Custom Hooks
Extract reusable stateful logic. Each call has independent state unless connected through shared provider/store.

### Controlled/uncontrolled inputs
Controlled values live in React state; uncontrolled values live in DOM. Choose based on validation, interaction, and performance.

---

# 24. Final Interview Readiness Checklist

Use this checklist to assess whether you can explain and demonstrate the repository's expected skills:

- [ ] Explain React rendering and reconciliation clearly.
- [ ] Explain why keys matter and how component identity works.
- [ ] Explain common Hooks with examples and trade-offs.
- [ ] Explain React 18 automatic batching, transitions, and deferred values.
- [ ] Explain React 19 Actions, new Hooks, refs, and compiler concepts.
- [ ] Implement `useDeferredValue` in a realistic search example.
- [ ] Debug stale closures, effect dependencies, and unnecessary rerenders.
- [ ] Optimize a large list and slow dashboard.
- [ ] Explain Redux Toolkit and server-state management.
- [ ] Write accessible forms and reusable components.
- [ ] Explain testing strategy and write component tests.
- [ ] Discuss architecture, security, and production trade-offs.
- [ ] Complete at least one machine-coding exercise independently.

## Suggested preparation order

1. React fundamentals and rendering.
2. Hooks: `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`.
3. React 18: automatic batching, `useTransition`, `useDeferredValue`.
4. React 19: Actions, `useActionState`, `useOptimistic`, `useFormStatus`, ref changes.
5. Performance, debugging, and senior scenarios.
6. State management, routing, testing, and TypeScript.
7. Architecture and machine-coding practice.

## How to answer senior interview questions

A strong answer should not stop at a definition. Explain:
1. **What it is** — a precise, simple definition.
2. **Why it exists** — the problem it solves.
3. **How it works** — lifecycle/data flow/code.
4. **When to use it** — a real production example.
5. **Trade-offs** — limitations, alternatives, failure cases.
6. **How to verify it** — tests, profiling, monitoring, or measurable outcomes.

### Example: “Explain `useDeferredValue`”
“`useDeferredValue` lets React defer updating a part of the UI that depends on a changing value. I would use it when a search input must remain responsive but filtering a large local dataset is expensive. The input updates immediately while the result list can temporarily render using the previous query. It is different from debounce: debounce delays execution and can reduce API calls, while `useDeferredValue` changes rendering priority and does not automatically prevent network requests.”

### Example: “How do you investigate unnecessary rerenders?”
“I first reproduce the issue and record it with React DevTools Profiler. I check which component rendered, commit duration, and whether props, state, or Context changed. Then I look for state that can be colocated, unstable object/function props, and broad Context updates. I apply memoization only if it reduces measured work, then compare before/after performance and run regression tests.”

---

## Scope and source note

This guide follows the 24-section organization and question topics in the linked GitHub React interview question bank. The answers are explanatory study answers and illustrative implementations, not a claim that every code fragment is a complete production application. Production solutions should add project-specific typing, validation, accessibility, error handling, tests, security controls, and version/framework compatibility checks.
