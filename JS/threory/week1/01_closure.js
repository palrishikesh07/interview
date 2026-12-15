// 1. What is Closure?
// A closure is a function that remembers variables from its outer (parent) function, even after the outer function has finished executing.

// In simple words:
// A function + its remembered outer variables = Closure.
// This happens because JavaScript functions remember the lexical environment in which they were created.



function outerFunction(){
    let count = 0
    let count2 = 0;
    function innerFuntion(){
        count++;
        count2++;
        console.log(count)
        console.log(count2)
        return {count, count2} // In case if we want to return the values
    }

    return innerFuntion;
}

const counter = outerFunction()
const {count,count2} =counter(); // Accept it with destructing
counter();
counter();
console.log(count,count2)


// function createBankAccount(initialBalance){
//     let balance = initialBalance;

//     return {

//         deposit(amount){
//             balance +=amount;
//             console.log("Balance : ",balance)
//         }

//     }
// }