// Debouncing is a performance optimization technique that delays the execution of a function until the user stops triggering an event for a specified amount of time.

// In simple words: If the user keeps typing, we wait. Once the user stops typing for 500ms, we execute the function.
// If called again before the delay ends, the timer resets.
// Used for search boxes, resize handlers, window scroll — prevents excessive calls.


// User does not enter any thing for specifed time,than only call api, other wise reset time



function debouncing(fn, delay = 1000) {
    let timer;
    return function (...args) {

        clearTimeout(timer); // Clear out last referenceo of setTimeout
        timer = setTimeout(() => {
            return fn(...args)
        }, delay);
    }
}



function search(query) {
    console.log(`Searching query ${query}`);
}


//// ES Function
// const debouncing = (fn, delay) => {
//     let timer;
//     return (...args) => {
//         clearTimeout(timer);
//         timer = setTimeout(() => {
//             return fn(...args)
//         }, delay);
//     }
// }

// const search = (query) => {
//     console.log(`Searching query ${query}`);
// }

const searchWithDebouncing = debouncing(search, 1000);

// searchWithDebouncing("H")
// searchWithDebouncing("Hr")
// searchWithDebouncing("Hri")
// searchWithDebouncing("Hris")
// searchWithDebouncing("Hrish")
// searchWithDebouncing("Hrishi")
// searchWithDebouncing("Hrishik")
// searchWithDebouncing("Hrishike")
// searchWithDebouncing("Hrishikes")
// searchWithDebouncing("Hrishikesh")
// searchWithDebouncing("Hrishikesh ")
// searchWithDebouncing("Hrishikesh P")
// searchWithDebouncing("Hrishikesh Pa")
// searchWithDebouncing("Hrishikesh Pal")

// search("H")
// search("Hr")
// search("Hri")
// search("Hris")
// search("Hrish")
// search("Hrishi")
// search("Hrishik")
// search("Hrishike")
// search("Hrishikes")
// search("Hrishikesh")
// search("Hrishikesh ")
// search("Hrishikesh P")
// search("Hrishikesh Pa")
// search("Hrishikesh Pal")



/*

| Feature     | Debouncing            | Throttling                |
| ----------- | --------------------- | ------------------------- |
| Executes    | After the event stops | Every fixed interval      |
| Calls       | One final call        | Multiple controlled calls |
| Best For    | Search input          | Scroll, resize, mousemove |
| Easy Memory | **Stop → Execute**    | **Every X ms → Execute**  |


*/






// function debounce(callback, delay) {
//     let timer;

//     return function (...args) {
//         clearTimeout(timer);

//         timer = setTimeout(() => {
//             callback.apply(this, args);
//         }, delay);
//     };
// }


// Implement any function with debounce feature
function debounce(fn, delay = 1000) {

    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn(args)   //  callback.apply(this, args);

        }, delay);
    }
}

// Normal function
function search(value) {
    console.log("API Called:", value);
}

// Apply debounce
const searchDebounce = debounce(search, 500);

// // Simulate typing
// searchDebounce("J");
// searchDebounce("Ja");
// searchDebounce("Java");
// searchDebounce("JavaScript");



function greetfunction(name) {
    return `Hello ${name}`;
}

function processUser(callbackFunction) {
    console.log(callbackFunction("John"));
}

// processUser(greetfunction);



// function multiply(a) {

//     return function (b) {
//         return a * b;
//     };

// }

// const result = multiply(5);
// console.log(result(3));

// // Output: 15



// const numbers = [1, 2, 3, 4, 5];

// // const result = numbers.map((num) => num * 2); // Map with single line function

// function multiplyBy2(num){
//     return num*2;
// }

// const result  = numbers.map(multiplyBy2)
// console.log(result);



// const numbers = [10, 15, 20, 25, 30];
// const result = numbers.filter((num) => num > 20);
// console.log(result);
// // Output: [25, 30]


const numbers = [10, 20, 30, 40];
const result = numbers.reduce((acc, curr) => {
  return acc + curr;
}, 0);

// console.log(result);

// Output: 100



const user = {
  name: "John",
  age:30,
  address: {
    city: "Bangalore",
    pin:"560103"
  }
};

// Shallow copy
const newUser = { ...user };

// newUser.name = "David";
// newUser.address.city = "Mumbai";
// newUser.age = 25;
// console.log(user.name);          // John
// console.log(newUser.age);          // 
// console.log(user.address.city);  // Mumbai

const employee = {
    name:"rishi",
    dob:"24/44/1998",
    deparment:{
        deparmetId:123,
        start_date:"122"
    }
}


// Spread
const arr1 = [1, 2, 3];
console.log(...arr1) // 1,2,3 spread


// Rest
function sumTotal(...numbers){ // rest

     return numbers.reduce((acc, curr) => acc + curr, 0);
}

console.log(sumTotal(10,2,3,4,5,6,7,8))