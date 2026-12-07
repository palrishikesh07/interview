# React.js Interview Preparation -- Basic to Advanced

**Target:** Senior React.js Developer / Tech Lead\
**Scope:** Core React, Hooks, React 18, React 19, performance,
architecture, testing, TypeScript, and hands-on coding.

> Use this as a question bank. Try answering each question aloud, then
> implement the coding questions without looking at solutions. Questions
> marked **★** are especially common or important.

------------------------------------------------------------------------

## 1. React Fundamentals -- Beginner

1.  ★ What is React, and what problems does it solve?
2.  What are the main features of React?
3.  What is a Single Page Application (SPA)?
4.  What is the difference between a library and a framework? Where does
    React fit?
5.  What is JSX? Is JSX mandatory to use React?
6.  How does JSX get converted into JavaScript?
7.  What is the Virtual DOM?
8.  How is the Virtual DOM different from the browser DOM?
9.  What is reconciliation in React?
10. What is the purpose of `React.createElement()`?
11. What are React elements?
12. What is the difference between a React element and a React
    component?
13. What are functional components?
14. What were class components, and how do they differ from function
    components?
15. What is the difference between props and state?
16. Are props mutable? Why?
17. What is one-way data flow in React?
18. What is component composition?
19. What is conditional rendering? What approaches can you use?
20. How do you render a list in React?
21. Why does React need a `key` when rendering lists?
22. Why should array indexes generally be avoided as keys?
23. What happens if two sibling elements have the same key?
24. What are fragments? Why use `React.Fragment` or `<>...</>`?
25. What is the difference between controlled and uncontrolled
    components?
26. What is the purpose of `children` props?
27. What are synthetic events in React?
28. How does event handling differ between React and plain HTML?
29. What is the difference between `onClick={handleClick}` and
    `onClick={handleClick()}`?
30. How do you pass data from a parent component to a child?
31. How do you communicate from a child component to a parent?
32. What is lifting state up?
33. What is prop drilling? How can you avoid it?
34. What is the difference between `null`, `undefined`, and `false` when
    rendering JSX?
35. Why should you not mutate state directly?

## 2. React Rendering and Reconciliation

1.  ★ What causes a React component to re-render?
2.  Does a parent re-render always cause its children to re-render?
3.  What is the render phase versus the commit phase?
4.  Explain React's reconciliation process.
5.  How does React decide whether to update, preserve, or replace a
    component?
6.  How do element type and `key` affect component identity?
7.  What happens to component state when its position or key changes?
8.  How can changing a `key` intentionally reset component state?
9.  What is batching of state updates?
10. What is automatic batching?
11. Why can state appear unchanged immediately after calling a state
    setter?
12. What is the difference between `setCount(count + 1)` and
    `setCount(prev => prev + 1)`?
13. What are stale state and stale closures?
14. How can you avoid stale state in event handlers and effects?
15. Why should render functions remain pure?
16. What are side effects in React?
17. Why should side effects not run directly during rendering?
18. What is Strict Mode, and what extra checks does it perform in
    development?
19. Why might an effect run more than once in development Strict Mode?
20. How would you investigate an unexpected re-render?

## 3. React Hooks -- Core Concepts

1.  ★ What are React Hooks, and why were they introduced?
2.  What problems did Hooks solve compared with class components?
3.  ★ What are the Rules of Hooks? Why do they exist?
4.  Why must Hooks be called at the top level of a component or custom
    Hook?
5.  Can Hooks be called inside loops, conditions, or nested functions?
6.  Can Hooks be used inside regular JavaScript functions?
7.  What is the difference between a built-in Hook and a custom Hook?
8.  What is the difference between state and a normal local variable?
9.  How does `useState` work conceptually?
10. When should you use the functional updater form of `useState`?
11. What is lazy initialization in `useState`?
12. Does setting state to the same value always trigger a visible
    update?
13. What is `useEffect` used for?
14. When does `useEffect` run?
15. What does an empty dependency array mean?
16. What happens when a dependency is omitted from the dependency array?
17. What is the cleanup function in `useEffect`?
18. In what order do effect setup and cleanup functions run?
19. How do you prevent a memory leak in an effect?
20. How do you cancel an API request when a component unmounts?
21. What is the difference between `useEffect` and `useLayoutEffect`?
22. When would `useLayoutEffect` be appropriate?
23. What is `useRef`?
24. What is the difference between `useRef` and `useState`?
25. Does changing `ref.current` cause a re-render?
26. How can you access a DOM element using `useRef`?
27. What is `useMemo`?
28. What is `useCallback`?
29. ★ Explain the difference between `useMemo` and `useCallback`.
30. Should every function be wrapped in `useCallback`? Why or why not?
31. Should every calculated value be wrapped in `useMemo`?
32. What is `useContext`?
33. How does Context API work?
34. What can cause consumers of a Context to re-render?
35. What are the limitations of Context API for frequently changing
    state?
36. What is `useReducer`?
37. When would you choose `useReducer` over `useState`?
38. What are the reducer function's responsibilities?
39. Why should reducers be pure?
40. What is `useImperativeHandle`?
41. What is `forwardRef`, and how has ref handling evolved in React 19?
42. What is `useId`, and where should it be used?
43. What is `useDebugValue`?
44. What is `useSyncExternalStore`?
45. What is `useInsertionEffect`, and what problem does it solve?
46. What is a custom Hook? How do you design one?
47. Can a custom Hook share state between components automatically?
48. How would you create a reusable data-fetching Hook?
49. How would you create a `useDebounce` Hook?
50. How would you create a `usePrevious` Hook?

## 4. React 18 -- Features and Interview Questions

1.  ★ What are the major features introduced in React 18?
2.  ★ What is concurrent rendering in React?
3.  Is concurrent rendering the same as multithreading?
4.  What is the React 18 root API?
5.  What is the difference between `ReactDOM.render()` and
    `createRoot()`?
6.  What is automatic batching in React 18?
7.  How did batching behavior change for promises, timeouts, and native
    event handlers?
8.  What is `startTransition`?
9.  What is `useTransition`?
10. What is the difference between `startTransition` and
    `useTransition`?
11. What does the `isPending` value returned by `useTransition`
    represent?
12. What is an urgent update versus a non-urgent update?
13. Give a real-world example where a transition improves user
    experience.
14. What is `useDeferredValue`?
15. ★ How is `useDeferredValue` different from `useTransition`?
16. When would you use `useDeferredValue` instead of debouncing?
17. Does `useDeferredValue` prevent network requests?
18. How does `useDeferredValue` help keep typing responsive?
19. What is Suspense in React 18?
20. What can Suspense coordinate?
21. What is streaming server-side rendering?
22. What is selective hydration?
23. What is the purpose of `hydrateRoot()`?
24. What is the difference between client rendering and hydration?
25. What are the limitations of Suspense for data fetching without a
    supporting framework or library?
26. What is the new Strict Mode behavior related to effects in React 18
    development?
27. How would you migrate an existing React 17 application to React 18?
28. Which React 18 features require using the new root API?
29. What compatibility issues might appear when upgrading to React 18?
30. How would you explain concurrent rendering to a non-technical
    stakeholder?

## 5. React 19 -- Features and Interview Questions

1.  ★ What are the important features introduced in React 19?
2.  What is the React Compiler, and what problem is it intended to
    solve?
3.  Is the React Compiler the same thing as the React runtime?
4.  Does React Compiler reduce the need for manual `useMemo` and
    `useCallback`?
5.  What is the `use` API in React 19?
6.  How is `use` different from normal Hooks?
7.  Can `use` be called conditionally?
8.  How can `use` read a Promise inside a component?
9.  What happens when a Promise read with `use` is still pending?
10. What is the `useActionState` Hook?
11. What problem does `useActionState` solve?
12. What are Actions in React 19?
13. What is the `useFormStatus` Hook?
14. Where must `useFormStatus` be called to read a parent form's status?
15. What is the `useOptimistic` Hook?
16. What is optimistic UI?
17. How would you implement optimistic updates for a like button?
18. What happens if an optimistic action fails?
19. What are React 19 form Actions?
20. How can a form use a function as its `action` prop?
21. What is the difference between a form Action and a traditional
    `onSubmit` handler?
22. What improvements were made to metadata support in React 19?
23. How does React 19 handle stylesheets and resource hints?
24. What are document metadata tags in React 19?
25. What changed about ref handling in React 19?
26. Is `forwardRef` still required for new React 19 components?
27. What are the improvements to hydration error reporting?
28. What is the difference between React 18 and React 19?
29. Which React 19 features would you use in a production application,
    and why?
30. What migration checks would you perform before upgrading an
    application to React 19?

## 6. Performance Optimization

1.  ★ How do you improve the performance of a React application?
2.  How do you identify unnecessary re-renders?
3.  What is `React.memo`?
4.  What is the difference between `React.memo`, `useMemo`, and
    `useCallback`?
5.  When can `React.memo` fail to prevent a re-render?
6.  How do object and function references affect memoization?
7.  What is shallow comparison?
8.  When would you provide a custom comparison function to `React.memo`?
9.  What is code splitting?
10. How do `React.lazy` and Suspense work together?
11. What is route-based code splitting?
12. What is component-based code splitting?
13. What is tree shaking?
14. What is bundle size, and how do you analyze it?
15. What is list virtualization?
16. When would you use `react-window` or a similar library?
17. How would you render 50,000 rows efficiently?
18. What is debouncing?
19. What is throttling?
20. What is the difference between debouncing and throttling?
21. How would you optimize a search box that calls an API?
22. How do you avoid unnecessary Context re-renders?
23. How can state colocation improve performance?
24. What is the cost of excessive memoization?
25. How would you optimize a slow dashboard with multiple charts and
    tables?
26. What is the React Profiler?
27. How do you use browser Performance tools to investigate slow
    rendering?
28. What is the difference between initial load performance and
    interaction performance?
29. How do image lazy loading and dynamic imports improve performance?
30. How would you measure whether an optimization actually helped?

## 7. State Management and Data Fetching

1.  What state types exist in a React application?
2.  What is the difference between local state, global state, server
    state, and URL state?
3.  When is Context API enough?
4.  When would you choose Redux Toolkit?
5.  What problems does Redux solve?
6.  Explain the Redux data flow.
7.  What are actions, reducers, and the store?
8.  What is Redux Toolkit, and why is it preferred over writing Redux
    manually?
9.  What is `createSlice`?
10. What is `configureStore`?
11. What is a selector?
12. What is memoized selection?
13. What is the purpose of Reselect?
14. What is Redux middleware?
15. What is Redux Thunk?
16. What is Redux Saga?
17. Compare Redux Thunk and Redux Saga.
18. How do you handle API calls with Redux Toolkit?
19. What is RTK Query?
20. How does RTK Query manage caching and request status?
21. How do you avoid duplicate API requests?
22. How do you handle API errors globally?
23. How do you persist selected Redux state?
24. What should not be stored in Redux?
25. How would you decide between Redux Toolkit, Zustand, Context API,
    and React Query?
26. What is server-state management?
27. What is cache invalidation?
28. How do you handle pagination and infinite scrolling?
29. How do you handle optimistic updates with a server-state library?
30. How would you design state management for a large enterprise
    application?

## 8. Forms and Validation

1.  What is a controlled form input?
2.  What is an uncontrolled form input?
3.  How do you handle multiple form fields with one change handler?
4.  How do you implement form validation?
5.  How do you validate fields on blur versus on submit?
6.  How do you display server-side validation errors?
7.  How do you handle dependent form fields?
8.  How do you implement a multi-step form?
9.  How do you prevent duplicate form submission?
10. How do you handle file uploads and progress?
11. How do you manage a very large form without unnecessary re-renders?
12. Compare native form handling, Formik, and React Hook Form.
13. How do React 19 Actions and form-related Hooks change form handling?
14. How do you make forms accessible?

## 9. Routing

1.  What is client-side routing?
2.  How does React Router work?
3.  What is the difference between `BrowserRouter` and `HashRouter`?
4.  What are nested routes?
5.  What are dynamic route parameters?
6.  How do you navigate programmatically?
7.  What is the difference between `Link` and `NavLink`?
8.  How do you implement protected routes?
9.  How do you handle role-based routes?
10. How do you preserve query parameters during navigation?
11. How do you implement lazy-loaded routes?
12. How do you handle a not-found route?
13. How do you prevent unauthorized users from accessing a page?
14. How do you handle route-level error boundaries?
15. How would you design routing for a large application?

## 10. Component Lifecycle and Class Components

1.  What are the lifecycle phases of a class component?
2.  Explain `constructor`, `render`, and `componentDidMount`.
3.  What is `componentDidUpdate`?
4.  What is `componentWillUnmount`?
5.  What is `shouldComponentUpdate`?
6.  What is `getDerivedStateFromProps`?
7.  What is `getSnapshotBeforeUpdate`?
8.  What is an error boundary?
9.  Can a function component itself be an error boundary using only
    built-in Hooks?
10. How do lifecycle methods map conceptually to Hooks?
11. Why is `useEffect` not an exact replacement for every lifecycle
    method?
12. How would you migrate a class component to a function component?

## 11. Error Handling, Security, and Accessibility

1.  What is an error boundary?
2.  Which errors are not caught by error boundaries?
3.  How do you handle errors in asynchronous event handlers?
4.  How do you build a global error-handling strategy?
5.  What is XSS?
6.  How can XSS happen in a React application?
7.  What is the risk of using `dangerouslySetInnerHTML`?
8.  How do you safely render user-generated HTML?
9.  How should authentication tokens be stored?
10. What are the security trade-offs between cookies and browser
    storage?
11. What is CSRF?
12. What is CORS, and is it an authentication mechanism?
13. How do you implement role-based UI permissions?
14. Why is hiding a button not sufficient authorization?
15. What are semantic HTML elements?
16. What is ARIA?
17. How do you make a modal accessible?
18. How do you support keyboard navigation?
19. How do you manage focus after navigation or opening a dialog?
20. How do you test accessibility?

## 12. Testing

1.  What types of tests should a React application have?
2.  What is the difference between unit, integration, and end-to-end
    testing?
3.  What is Jest?
4.  What is React Testing Library?
5.  Why does React Testing Library encourage testing user behavior?
6.  What is the difference between `getBy`, `queryBy`, and `findBy`?
7.  What is the purpose of `userEvent`?
8.  How do you test a component that fetches data?
9.  How do you mock an API request?
10. How do you test custom Hooks?
11. How do you test Context providers?
12. How do you test Redux-connected components?
13. How do you test loading, success, and error states?
14. How do you test a debounced input?
15. How do you test a component that uses `useTransition`?
16. What is snapshot testing, and what are its limitations?
17. How do you reduce flaky tests?
18. What should be covered by Playwright rather than unit tests?
19. How do you test responsive behavior?
20. How do you integrate tests into a CI/CD pipeline?

## 13. TypeScript with React

1.  Why use TypeScript with React?
2.  How do you type component props?
3.  What is the difference between `type` and `interface`?
4.  How do you type optional props and default values?
5.  How do you type `children`?
6.  How do you type `useState`?
7.  How do you type `useRef`?
8.  How do you type event handlers?
9.  What is the difference between `React.ChangeEvent` and
    `React.MouseEvent`?
10. How do you type a form submit handler?
11. How do you type a generic reusable component?
12. How do you type a custom Hook?
13. How do you type a Context provider safely?
14. How do you type reducer state and actions?
15. How do you model API response types?
16. How do discriminated unions help model component states?
17. How do you type polymorphic components?
18. How do you avoid using `any`?
19. How do you type refs passed between components?
20. What are common TypeScript mistakes in React applications?

## 14. Advanced React Architecture

1.  How would you structure a large React application?
2.  What is feature-based folder structure?
3.  What is the container-presentational component pattern?
4.  What is the compound component pattern?
5.  What is the render props pattern?
6.  What is a higher-order component (HOC)?
7.  Compare HOCs, render props, and custom Hooks.
8.  What is dependency inversion in frontend architecture?
9.  How do you build reusable design-system components?
10. How do you manage shared components across multiple teams?
11. What is micro-frontend architecture?
12. When would you choose micro-frontends?
13. What are the disadvantages of micro-frontends?
14. How can multiple micro-frontends share authentication and state?
15. What is Module Federation?
16. How do you handle version conflicts between micro-frontends?
17. How do you design a scalable frontend API layer?
18. How do you separate business logic from UI?
19. How do you manage feature flags?
20. How do you handle environment-specific configuration?
21. How do you manage application-wide logging and monitoring?
22. How do you design a frontend error and fallback strategy?
23. How do you maintain backward compatibility in shared components?
24. How would you migrate a legacy React application incrementally?
25. How do you review code quality in a large React team?

## 15. Server-Side Rendering and Modern React Frameworks

1.  What is server-side rendering (SSR)?
2.  What is static site generation (SSG)?
3.  What is client-side rendering (CSR)?
4.  Compare CSR, SSR, and SSG.
5.  What is hydration?
6.  What causes hydration mismatches?
7.  What is streaming SSR?
8.  What is selective hydration?
9.  What is React Server Components (RSC)?
10. What is the difference between Server Components and Client
    Components?
11. Can a Server Component use `useState` or `useEffect`?
12. What does the `'use client'` directive mean in frameworks that
    support RSC?
13. Does `'use client'` mean the component is never rendered on the
    server?
14. How do Server Components reduce client-side JavaScript?
15. What are the limitations of Server Components?
16. How do you pass data from a Server Component to a Client Component?
17. What is the difference between React and Next.js?
18. How do you choose between SSR and client-side data fetching?
19. How do you handle authentication in SSR applications?
20. How do you improve SEO in a React-based application?

## 16. Hands-on Coding Questions -- Beginner

1.  Implement a counter using `useState`.
2.  Implement a show/hide password field.
3.  Implement a toggle button.
4.  Render a list of users using `map`.
5.  Add and remove items from a list.
6.  Implement a simple todo application.
7.  Build a controlled input component.
8.  Implement a character counter for a textarea.
9.  Create a dropdown and close it when a user selects an option.
10. Implement conditional rendering for loading, error, and success
    states.
11. Create a reusable Button component with props.
12. Build a parent-child communication example.
13. Implement a search filter for a list of employees.
14. Sort a table by name and salary.
15. Implement pagination for a static list.

## 17. Hands-on Coding Questions -- Hooks

1.  ★ Implement a custom `useDebounce` Hook.
2.  Implement a custom `useThrottle` Hook.
3.  Implement a custom `usePrevious` Hook.
4.  Implement a custom `useLocalStorage` Hook.
5.  Implement a custom `useToggle` Hook.
6.  Implement a custom `useOutsideClick` Hook.
7.  Implement a custom `useWindowSize` Hook.
8.  Implement a custom `useFetch` Hook.
9.  Implement a custom `useOnClickOutside` Hook.
10. Implement a custom `useOnlineStatus` Hook.
11. Implement a timer using `useEffect` and `useRef`.
12. Implement a stopwatch with start, pause, and reset.
13. Implement an interval Hook that always uses the latest callback.
14. Implement a form Hook that manages values and validation.
15. Implement a Hook that detects whether a component is mounted, and
    discuss whether it is actually needed.
16. Implement a Hook that synchronizes state with the URL query string.
17. Implement a Hook that cancels an in-flight API request on cleanup.
18. Implement a Hook that handles keyboard shortcuts.
19. Implement a reusable modal Hook.
20. Implement a Hook that tracks previous route or tab selection.

## 18. Hands-on Coding Questions -- React 18 and 19

1.  ★ Implement a search page using `useDeferredValue`.
2.  Implement a large filtered list and keep the input responsive using
    `useDeferredValue`.
3.  Implement a tab switcher using `useTransition`.
4.  Compare the user experience of a search filter implemented with
    debouncing and `useDeferredValue`.
5.  Implement a non-urgent update using `startTransition`.
6.  Show a pending indicator using `useTransition`.
7.  Implement a Suspense boundary with a lazy-loaded component.
8.  Implement route-level lazy loading.
9.  Build a form using React 19 Actions.
10. Implement a form using `useActionState`.
11. Implement a submit button using `useFormStatus`.
12. Implement an optimistic like button using `useOptimistic`.
13. Handle an optimistic update failure and explain the resulting UI.
14. Read a Promise with the React 19 `use` API inside a Suspense
    boundary.
15. Demonstrate ref handling in React 19.
16. Explain which of these examples need a framework or supporting
    data-fetching mechanism.

## 19. Output Prediction and Debugging Questions

1.  What is printed when multiple state updates are called in one click
    handler?
2.  What happens when `setCount(count + 1)` is called three times in the
    same handler?
3.  What changes when the functional updater form is used three times?
4.  Why can an effect run with an outdated value?
5.  Find the bug in an effect that uses a value but omits it from
    dependencies.
6.  Why does an interval sometimes keep using the initial state value?
7.  Why does an object in a dependency array cause an effect to run
    repeatedly?
8.  Why does a component enter an infinite render loop?
9.  Why does a child re-render when its parent state changes?
10. Why does `React.memo` not prevent a child from re-rendering when a
    callback prop changes?
11. Why does an input lose focus after each keystroke?
12. Why does a list display incorrect state after deleting an item when
    array indexes are used as keys?
13. Why does state reset when switching between two conditional
    components?
14. Why does an effect cleanup run before the next effect setup?
15. Why can an API request update state after a component is no longer
    interested in the result?
16. What causes a hydration mismatch?
17. Why might a component render twice in development but not
    production?
18. Why does a Context update re-render many components?
19. Why does `useMemo` not guarantee that a calculation runs only once?
20. Diagnose a slow component using React Profiler.

## 20. Scenario-Based Questions -- Senior Developer

1.  A page renders 20,000 records and becomes slow. How would you
    investigate and optimize it?
2.  A search box calls an API on every keystroke. How would you improve
    it?
3.  A dashboard has five widgets that fetch data independently. How
    would you design data fetching and loading states?
4.  A child component re-renders every time its parent renders. How
    would you investigate?
5.  A component has a very large `useEffect` with many dependencies. How
    would you refactor it?
6.  Two components need to share state but are far apart in the
    component tree. What would you choose?
7.  A global Context update causes the entire application to re-render.
    How would you fix it?
8.  An API request is slow and users can navigate away before it
    completes. How would you handle cancellation?
9.  Users sometimes see stale data after changing filters quickly. How
    would you prevent race conditions?
10. A form has 100 fields and typing is slow. How would you optimize it?
11. A page has a large bundle and poor initial load performance. What
    would you do?
12. A production application crashes because of an unexpected component
    error. How would you prevent the whole application from becoming
    unusable?
13. You need to introduce a new design system without breaking existing
    pages. How would you plan the migration?
14. Your team has inconsistent patterns for API calls and state
    management. How would you standardize them?
15. How would you design authentication and authorization for a React
    application?
16. How would you handle access-token expiry and refresh-token failures?
17. A user opens the same application in multiple tabs. How would you
    synchronize logout?
18. You need to support multiple roles with different menus and
    permissions. How would you design it?
19. A React application must support low-end devices and slow networks.
    What would you prioritize?
20. How would you investigate a performance regression introduced by a
    recent release?
21. How would you design a reusable data table with sorting, filtering,
    pagination, and server-side data?
22. How would you implement optimistic updates while keeping the UI
    consistent with the server?
23. How would you decide whether to use a monolith frontend or
    micro-frontends?
24. How would you divide a large React application among multiple
    development teams?
25. How would you mentor a developer who frequently misuses `useEffect`
    and memoization?

## 21. Practical Machine-Coding / Mini-Project Rounds

1.  Build an employee management application with create, edit, delete,
    search, and pagination.
2.  Build an autocomplete component with API integration, debounce,
    keyboard navigation, and loading states.
3.  Build a reusable data table with sorting, filtering, pagination, and
    row selection.
4.  Build a multi-step registration form with validation and a review
    screen.
5.  Build a shopping cart with quantity updates, price calculation, and
    persistent state.
6.  Build a nested comments component with reply and delete
    functionality.
7.  Build a file upload component with progress, cancel, retry, and
    validation.
8.  Build a notification system with success, error, and warning
    messages.
9.  Build a modal component with focus management, Escape handling, and
    outside-click behavior.
10. Build a Kanban board with drag-and-drop and persistent state.
11. Build a dashboard with independently loaded widgets and error
    boundaries.
12. Build a role-based navigation system.
13. Build a searchable list with `useDeferredValue`.
14. Build an infinite-scroll feed with request cancellation and
    duplicate prevention.
15. Build a reusable custom Hook library with tests.

## 22. React 18 vs React 19 -- Comparison Questions

1.  What are the major differences between React 18 and React 19?
2.  How did React 19 improve form handling?
3.  What is the difference between `useTransition` and `useActionState`?
4.  What is the difference between `useDeferredValue` and
    `useOptimistic`?
5.  How did ref handling change in React 19?
6.  How does the React Compiler affect performance optimization?
7.  What is the difference between Suspense in React 18 and newer React
    capabilities?
8.  What are the new metadata and resource-loading capabilities?
9.  Which React 18 patterns can be simplified with React 19?
10. How would you upgrade a production application safely?

## 23. Questions You Should Be Able to Explain with Code

For each item, prepare a short explanation, a working code example, a
real-world use case, and one limitation or trade-off.

-   [ ] `useState`
-   [ ] `useEffect`
-   [ ] `useRef`
-   [ ] `useMemo`
-   [ ] `useCallback`
-   [ ] `useContext`
-   [ ] `useReducer`
-   [ ] `useLayoutEffect`
-   [ ] `useImperativeHandle`
-   [ ] `useId`
-   [ ] `useTransition`
-   [ ] `useDeferredValue`
-   [ ] `useSyncExternalStore`
-   [ ] `useActionState`
-   [ ] `useOptimistic`
-   [ ] `useFormStatus`
-   [ ] `React.memo`
-   [ ] `React.lazy`
-   [ ] Suspense
-   [ ] Error boundaries
-   [ ] Custom Hooks
-   [ ] Controlled and uncontrolled inputs

## 24. Final Interview Readiness Checklist

-   [ ] I can explain React rendering and reconciliation clearly.
-   [ ] I understand why keys matter and how component identity works.
-   [ ] I can explain all common Hooks with examples and trade-offs.
-   [ ] I can explain React 18 features, especially automatic batching,
    transitions, and deferred values.
-   [ ] I can explain React 19 Actions, new Hooks, refs, and compiler
    concepts.
-   [ ] I can implement `useDeferredValue` in a realistic search
    example.
-   [ ] I can debug stale closures, effect dependencies, and unnecessary
    re-renders.
-   [ ] I can optimize a large list and a slow dashboard.
-   [ ] I understand Redux Toolkit and server-state management.
-   [ ] I can write accessible forms and reusable components.
-   [ ] I can explain testing strategy and write component tests.
-   [ ] I can discuss architecture, security, and production trade-offs.
-   [ ] I can complete at least one machine-coding exercise without
    assistance.

------------------------------------------------------------------------

## Suggested Preparation Order

1.  React fundamentals and rendering.
2.  Hooks, especially `useState`, `useEffect`, `useRef`, `useMemo`, and
    `useCallback`.
3.  React 18: automatic batching, `useTransition`, and
    `useDeferredValue`.
4.  React 19: Actions, `useActionState`, `useOptimistic`,
    `useFormStatus`, and ref changes.
5.  Performance, debugging, and scenario-based questions.
6.  State management, routing, testing, and TypeScript.
7.  Architecture and machine-coding practice.

**Important:** React version-specific behavior can depend on the exact
React version and framework used by the project. Verify the version
before describing a feature as available or stable.
