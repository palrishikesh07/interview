import { createStore } from "./store.js";
import { counterReducer } from "./counterReducer.js";

const store = createStore(counterReducer);

const unsubscribe = store.subscribe(() => {
  console.log("State updated:", store.getState());
});

store.dispatch({ type: "INCREMENT" }); // State updated: { count: 1 }
store.dispatch({ type: "INCREMENT" }); // State updated: { count: 2 }
store.dispatch({ type: "DECREMENT" }); // State updated: { count: 1 }

unsubscribe();
store.dispatch({ type: "INCREMENT" }); // No log (state is still { count: 2 })
