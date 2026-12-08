# React.js Tricky Interview Questions -- Beginner to Senior

A practical question bank for React.js interviews, focused on coding
exercises, hooks, JavaScript behaviour, rendering, asynchronous work,
performance, architecture, and React 18/19.

**Audience:** React developers preparing for Frontend Engineer, Senior
Software Engineer, and Tech Lead interviews.

**How to use this guide** - Try each coding question yourself before
looking up a solution. - Explain the reasoning, not just the syntax. -
For every implementation, consider loading/error states, cleanup,
accessibility, and edge cases. - Be ready to explain JavaScript concepts
that appear inside React questions.

------------------------------------------------------------------------

## 1. Counter, Timer & Interval Questions

1.  Create a counter that automatically increments every second without
    clicking.
2.  Create a counter that decrements every second.
3.  Create a counter with Start, Stop, and Reset buttons.
4.  Stop a counter automatically when it reaches 10.
5.  Create a countdown timer from 60 to 0.
6.  Create a stopwatch with Start, Pause, and Reset.
7.  Create a timer that starts only when the component is mounted.
8.  Create a counter that increments every second but skips every third
    number.
9.  Create a counter that increases by 5 every second.
10. Create a counter that pauses when the browser tab is inactive.
11. Create a timer using `setTimeout` instead of `setInterval`.
12. Explain what happens if you forget `clearInterval` inside
    `useEffect`.
13. Why might a counter keep showing `1` instead of incrementing
    continuously?
14. How would you fix a stale closure problem in `setInterval`?
15. Implement a timer using `useRef` to store the interval ID.

## 2. `useState` Tricky Coding Questions

1.  Why does `setCount(count + 1)` sometimes produce unexpected results?
2.  What is the output of calling `setCount(count + 1)` three times in
    one event handler?
3.  How can you increment a counter three times correctly in one event
    handler?
4.  Implement a toggle button using `useState`.
5.  Create a form with multiple input fields using a single state
    object.
6.  Update one property of an object without modifying the other
    properties.
7.  Add an item to an array using `useState`.
8.  Remove an item from an array by ID.
9.  Update an array item by ID.
10. Implement a nested object state update.
11. Why should we not directly mutate state?
12. What is the difference between `useState` and `useReducer`?
13. When does React batch multiple state updates?
14. What is functional state updating?
15. What happens if you update state inside the render function?

## 3. `useEffect` Tricky Questions

1.  What happens when you use `useEffect` without a dependency array?
2.  What happens when you use `useEffect([])`?
3.  What happens when you use `useEffect([count])`?
4.  Why can `useEffect` appear to execute twice in React Strict Mode
    during development?
5.  How do you prevent an infinite loop inside `useEffect`?
6.  Fetch API data when the component mounts.
7.  Fetch API data whenever a search keyword changes.
8.  Cancel an API request when the component unmounts.
9.  How do you prevent race conditions in API calls?
10. Why should you not make the `useEffect` callback itself `async`?
11. What is the cleanup function in `useEffect`?
12. Can we have multiple `useEffect` hooks in one component?
13. What happens when a dependency is an object?
14. Why can `useEffect` run even when object contents appear unchanged?
15. What is the difference between `useEffect` and `useLayoutEffect`?
16. How do you execute an effect only when a particular state changes,
    excluding the initial render?
17. How do you implement `componentDidMount`, `componentDidUpdate`, and
    `componentWillUnmount` behaviour using hooks?
18. What happens if you pass an empty dependency array but use state
    variables inside the effect?
19. How do you avoid stale closures in effects?
20. When should you avoid using `useEffect` altogether?

## 4. `useRef` Tricky Questions

1.  What is the difference between `useRef` and `useState`?
2.  Create an input field and automatically focus it when the component
    mounts.
3.  Store the previous value of a state variable using `useRef`.
4.  Create a timer using `useRef`.
5.  Why does changing `ref.current` not trigger a component re-render?
6.  How do you access a DOM element using `useRef`?
7.  How do you store an interval ID using `useRef`?
8.  How can `useRef` help avoid unnecessary renders?
9.  What is the difference between `createRef` and `useRef`?
10. Can we use `useRef` to store previous props?

## 5. API Calling & Asynchronous React Questions

1.  Fetch data from an API using `useEffect`.
2.  Implement API loading, success, and error states.
3.  Implement search functionality using an API.
4.  Implement API search with a 500ms debounce.
5.  Implement infinite scrolling.
6.  Implement pagination with Next and Previous buttons.
7.  How do you cancel an API request using `AbortController`?
8.  How do you prevent duplicate API calls?
9.  How do you handle multiple API calls using `Promise.all`?
10. What is the difference between `Promise.all` and
    `Promise.allSettled`?
11. How do you implement API retry logic?
12. How do you prevent an older API response from overwriting a newer
    response?
13. How would you implement caching for API responses?
14. How do you handle token expiration and refresh?
15. How would you implement optimistic UI updates?

## 6. JavaScript Concepts Asked Through React Coding

1.  What is a closure? Demonstrate it using `useEffect`.
2.  What is a stale closure?
3.  Explain event loop behaviour in React applications.
4.  What is the difference between microtasks and macrotasks?
5.  Explain `setTimeout` vs `setInterval`.
6.  What is debouncing? Implement it.
7.  What is throttling? Implement it.
8.  What is the difference between `map`, `filter`, and `reduce`?
9.  Explain shallow copy vs deep copy.
10. What is immutability?
11. What is the difference between `==` and `===`?
12. Explain `this` in JavaScript.
13. What is event bubbling?
14. What is event delegation?
15. What is the difference between synchronous and asynchronous code?

## 7. React Rendering & Performance Questions

1.  Why does a React component re-render?
2.  Does updating a parent component re-render its children?
3.  What is React reconciliation?
4.  What is the Virtual DOM?
5.  What is React Fiber?
6.  What is the difference between `React.memo` and `useMemo`?
7.  What is the difference between `useMemo` and `useCallback`?
8.  Why does `React.memo` sometimes fail to prevent re-rendering?
9.  How do you prevent unnecessary child component re-renders?
10. What is lazy loading in React?
11. Implement code splitting using `React.lazy`.
12. What is Suspense?
13. What is list virtualization?
14. Why are keys important in React lists?
15. Why should we avoid using array indexes as keys?
16. How would you optimise a React application with 10,000 list items?
17. What is `useTransition`?
18. What is `useDeferredValue`?
19. What is automatic batching in React 18?
20. How do you identify unnecessary renders using React DevTools
    Profiler?

## 8. React Hooks -- Tricky Implementation Questions

1.  Implement your own `useToggle` hook.
2.  Implement your own `usePrevious` hook.
3.  Implement your own `useDebounce` hook.
4.  Implement your own `useThrottle` hook.
5.  Implement your own `useInterval` hook.
6.  Implement your own `useLocalStorage` hook.
7.  Implement your own `useFetch` hook.
8.  Implement your own `useWindowSize` hook.
9.  Implement your own `useOutsideClick` hook.
10. Implement your own `useOnClickOutside` hook.
11. Implement your own `useCopyToClipboard` hook.
12. Implement your own `useOnlineStatus` hook.
13. Implement your own `useEventListener` hook.
14. Implement your own `useCountdown` hook.
15. Implement a custom hook that tracks previous state and current
    state.

## 9. React Forms & UI Coding Challenges

1.  Create a controlled input component.
2.  Create an uncontrolled input component.
3.  Explain controlled vs uncontrolled components.
4.  Create a dynamic form with multiple fields.
5.  Create a form with validation.
6.  Validate email and password fields.
7.  Implement password show/hide functionality.
8.  Create a multi-step form.
9.  Implement a select dropdown with search.
10. Create a reusable modal component.
11. Close a modal when clicking outside it.
12. Create tabs using React state.
13. Create an accordion component.
14. Implement a star-rating component.
15. Create an autocomplete search box.
16. Implement a file upload with preview.
17. Create a drag-and-drop list.
18. Create a toast notification component.
19. Implement a nested comments UI.
20. Create a reusable table with sorting and filtering.

## 10. React Architecture & Senior-Level Scenario Questions

1.  How would you structure a large React application?
2.  How would you design reusable components?
3.  How do you share state between unrelated components?
4.  Context API vs Redux Toolkit: when would you use each?
5.  What is prop drilling and how do you avoid it?
6.  How would you implement role-based access control?
7.  How would you protect routes?
8.  How do you handle global API errors?
9.  How would you implement authentication in React?
10. How do you manage environment variables?
11. How do you handle error boundaries?
12. How do you implement micro-frontends?
13. How would you manage state in a complex banking application?
14. How do you handle multiple API requests on a dashboard?
15. How do you prevent unnecessary API requests when navigating between
    pages?

## 11. React 18 and React 19 Tricky Questions

1.  What is automatic batching in React 18?
2.  What is concurrent rendering?
3.  What is `useTransition`?
4.  What is `useDeferredValue`?
5.  What is the difference between `useEffect` and `useLayoutEffect`?
6.  What is the `use` API in React 19?
7.  What is `useActionState`?
8.  What is `useOptimistic`?
9.  What is `useFormStatus`?
10. What are React Server Components?
11. What is the difference between Server Components and Client
    Components?
12. What are Actions in React 19?
13. What is the ref-as-prop behaviour in React 19?
14. What is the purpose of `useId`?
15. What are the limitations of Suspense?

## 12. Output-Based Tricky React Questions

### Q1. What will be the output?

``` jsx
const [count, setCount] = useState(0);

const handleClick = () => {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
};
```

What will the final count be after clicking once? Explain why.

### Q2. What is wrong with this code?

``` jsx
useEffect(() => {
  setCount(count + 1);
}, [count]);
```

Will this cause an infinite loop? Why?

### Q3. Why does this code print the old value?

``` jsx
const handleClick = () => {
  setCount(count + 1);
  console.log(count);
};
```

### Q4. What is wrong with this interval?

``` jsx
useEffect(() => {
  const timer = setInterval(() => {
    setCount(count + 1);
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

### Q5. How many times will this component render?

Assume React Strict Mode is disabled.

``` jsx
function App() {
  console.log("Render");

  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(1);
  }, []);

  return <h1>{count}</h1>;
}
```

### Q6. What is the problem here?

``` jsx
const user = { name: "Asha" };

user.name = "Ravi";
setUser(user);
```

### Q7. Will the child component re-render? Explain why.

``` jsx
const Child = React.memo(({ user }) => {
  console.log("Child rendered");
  return <h1>{user.name}</h1>;
});

function Parent() {
  const user = { name: "Asha" };

  return <Child user={user} />;
}
```

------------------------------------------------------------------------

## 13. Preparation Priority

### Phase 1 -- Hooks and JavaScript (Highest priority)

-   Counter and timer
-   `useState` and functional updates
-   `useEffect` dependencies and cleanup
-   Stale closures
-   API calls and debounce
-   JavaScript event loop

### Phase 2 -- Practical React (High priority)

-   `useRef`
-   Custom hooks
-   Forms and validation
-   Pagination and infinite scrolling
-   Modal, tabs, and accordion
-   React rendering and memoization

### Phase 3 -- Senior React (Advanced)

-   React Fiber and reconciliation
-   Concurrent rendering
-   React 18 and React 19
-   Redux Toolkit and Context
-   Performance optimisation
-   Architecture and micro-frontends

------------------------------------------------------------------------

## 14. 30-Day Practical Interview Challenge

### Week 1 -- Hooks and JavaScript

Practise: - Counter - Timer - `useState` - `useEffect` - Closures -
Debounce - Throttle

### Week 2 -- Practical UI Coding

Practise: - Forms - Modal - Tabs - Autocomplete - Pagination - API
integration

### Week 3 -- Advanced React

Practise: - Custom hooks - `useRef` - Memoization - React 18 and React
19 - Performance

### Week 4 -- Senior-Level Interviews

Practise: - Architecture - Redux - Scenario-based questions -
Output-based questions - Mock interviews

------------------------------------------------------------------------

## 15. Self-Evaluation Checklist

For every coding question, check whether you can:

-   [ ] Explain the requirement in your own words.
-   [ ] Identify the correct React hooks and JavaScript concepts.
-   [ ] Write the code without copying a solution.
-   [ ] Explain why your implementation works.
-   [ ] Handle cleanup and component unmounting where needed.
-   [ ] Handle edge cases and errors.
-   [ ] Explain performance implications.
-   [ ] Answer at least two follow-up questions.

------------------------------------------------------------------------

## 16. Interview Practice Method

For each coding problem, follow this approach:

1.  **Understand:** Repeat the requirement in your own words.
2.  **Plan:** Identify state, effects, events, and data flow.
3.  **Implement:** Write the simplest correct solution first.
4.  **Test:** Check initial state, repeated updates, edge cases, and
    unmounting.
5.  **Explain:** Describe the solution and why you chose each hook.
6.  **Optimise:** Discuss whether optimisation is actually necessary.

### Final Advice

Do not memorise only the code. Interviewers can change one
requirement---for example, from an automatic counter to a countdown that
pauses when the browser tab is inactive.

If you understand state updates, effects, closures, cleanup, and browser
timers, you can solve many variations of the same problem.

**Goal:** Become comfortable translating small requirements into correct
React code and explaining your decisions confidently.
