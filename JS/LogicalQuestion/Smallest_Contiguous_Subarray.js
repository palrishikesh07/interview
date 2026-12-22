// Given an integer array nums and an integer k, find the length of the smallest contiguous subarray whose sum is exactly equal to k.
// If no such subarray exists, return -1.

let nums = [-2, -1, 2, 1]
let k = 1
// output:2


// let nums = [1, 2, 3, 4, 5]
// let k = 9
// output:2

// let nums = [2, 4, 6]
// let k = 5
// output:-1






function findContinguousSmallest(arr, k) {
    let n = arr.length;

    let minLength = Infinity


    for (let i = 0; i < n; i++) {

        let sum = 0

        for (let j = i + 1; j < n; j++) {
            sum += arr[j];
            if (sum == k) {
                minLength = Math.min(minLength, j - i + 1);
            }
        }
    }

    return minLength == Infinity ? -1 : minLength
}






// console.log(findContinguousSmallest(nums,k))





function minSubArrayLenOptimal(nums, k) {
    let map = new Map()

    let sum = 0
    let minLength = Infinity;

    // Prefix sum 0 exists before the array starts

    map.set(0, -1)

    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];

        let requiredSum = sum - k;

        if (map.has(requiredSum)) {
            let length = i - map.get(requiredSum);
            minLength = Math.min(minLength, length);
        }


        // Store the latest index to get the shortest subarray
        map.set(sum, i);
    }
    return minLength === Infinity ? -1 : minLength;


}

console.log(minSubArrayLenOptimal([-2, -1, 2, 1], 1)); // 1
console.log(minSubArrayLenOptimal([1, 2, 3, 4, 5], 9)); // 2
console.log(minSubArrayLenOptimal([2, 4, 6], 5));       // -1






function minSubArrayLenSliding(nums, k) {
    let left = 0;
    let sum = 0;
    let minLength = Infinity;

    for (let right = 0; right < nums.length; right++) {
        sum += nums[right];

        while (sum > k) {
            sum -= nums[left];
            left++;
        }

        if (sum === k) {
            minLength = Math.min(minLength, right - left + 1);
        }
    }

    return minLength === Infinity ? -1 : minLength;
}

console.log(minSubArrayLenSliding([1, 2, 3, 4, 5], 9));
// 2

console.log(minSubArrayLenSliding([2, 4, 6], 5));
// -1

console.log(minSubArrayLenSliding([1, 2, 3, 2, 1], 5));
// 2


// var a = 10










// let nums = [-2, -1, 2, 1]
// let k = 1





// function sayHi(){
//     console.log('Hi')
// }





// (function () {
//     console.log("Hello JavaScript!");
// })();


// async function abc(){

//     let result = a+b; // Syncherous 

//     const apiData= await fetch(""); /// Async

//     console.log("Hello ")
// }
