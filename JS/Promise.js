// //Promise.race(promises) resolves or rejects as soon as the FIRST promise settles (either way).
// // Useful for timeouts: race a fetch against a timeout promise. The result/error is that of the fastest promise.

// const slow = new Promise(r => setTimeout(() => r('slow'), 2000));
// const fast = new Promise(r => setTimeout(() => r('fast'), 500)); 

// // Promise.race([slow, fast])
// // .then(console.log); // 'fast'



// // Promise.any(promises) resolves with the value of the FIRST fulfilled/successful promise.
// // Rejects only if ALL promises reject, with an AggregateError. 
// // Opposite of Promise.all in behavior — optimistic.

// const p1 = Promise.reject('err1'); 
// const p2 = Promise.reject('err2'); 
// const p3 = Promise.resolve('success'); 
// // Promise.any([p1, p2, p3]).then(v => console.log(v)); // 'success'







// // PENDING
// const pendingPromise = new Promise((resolve, reject) => {
//     // Neither resolve nor reject is called
// });

// // FULFILLED (SUCCESS)
// const successPromise = new Promise((resolve, reject) => {
//     resolve("Data fetched successfully!");
// });

// // REJECTED (FAILED)
// const failedPromise = new Promise((resolve, reject) => {
//     reject("Something went wrong!");
// });

// // Check all three
// pendingPromise.then(console.log).catch(console.error);

// successPromise.then(console.log).catch(console.error);

// failedPromise.then(console.log).catch(console.error);



// function getUser(userId) {
//   fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
//     .then((response) => {
//       // fetch doesn't throw on 404/500, so check manually
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`);
//       }
//       return response.json(); // returns another Promise
//     })
//     .then((data) => {
//       console.log("User:", data.name);
//     })
//     .catch((error) => {
//       // Catches network errors AND any error thrown above
//       console.error("Failed to fetch user:", error.message);
//     })
//     .finally(() => {
//       // Always runs (great for hiding a loading spinner)
//       console.log("Request finished.");
//     });
// }

// getUser(1);













// async function getUser(userId) {
//   try {
//     const response = await fetch(
//       `https://jsonplaceholder.typicode.com/users/${userId}`
//     );

//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }

//     const data = await response.json();
//     console.log("User:", data.name);

//   } catch (error) {
//     // Catches network errors, JSON parsing errors, and manual throws
//     console.error("Failed to fetch user:", error.message);
//   } 
//   finally {
//     console.log("Request finished.");
//   }
// }

// getUser(1);



// const getResult=()=>{
//     console.log("This is Normal Function 1")
// }


// const getResult2=()=>{
//     console.log("This is Normal Function 2")
// }



// async function testAnb(){
//     console.log("start")

//     const resutl1 = await getResult();

//     console.log("Middle")
//     const resutl2 = await getResult2();
//     console.log("End")

// }


// testAnb();



// window.addEventListener('unhandledrejection', (event) => { 

//  })


// const user = { name: "John", age: 25 };

// const { name: userName, age: userAge } = user;
// console.log(userName); // John
// console.log(userAge);  // 30


function infinteSum(a) {

    return function (b) {
        if (b != undefined) {
            return infinteSum(a + b);
        }
        return a;
    }

}

console.log(infinteSum(10)(20)())


function apiRequest(baseUrl) {
  return function (endpoint) {
    return function (method) {
      return fetch(`${baseUrl}${endpoint}`, {
        method: method
      });
    };
  };
}



// // const apiRequest = baseUrl => endpoint => method => {
// //   return fetch(`${baseUrl}${endpoint}`, {
// //     method: method
// //   });
// // };
// // Configure API base URL once
// const api = apiRequest("https://api.example.com");
// // Reuse the configured API
// const getUsers = api("/users")("GET");
// const getProducts = api("/products")("GET");
// const createUser = api("/users")("POST");



function* genFn(){
    yield 10;
    yield 11;
    yield 12;
    yield 13;
}

const genCallFn = genFn();
console.log(genCallFn.next())
console.log(genCallFn.next())
console.log(genCallFn.next())
console.log(genCallFn.next())
console.log(genCallFn.next())