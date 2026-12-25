// Problem: Find a contiguous subarray of length k that has the maximum average value and return this value.

// Pattern: Fixed-size window.
// Approach: Similar to Problem 1, track the maximum sum of any window of size k, then divide by k at the end to avoid repeated floating-point division inside the loop.

function findMaxAverage(arr, k) {
    const n = arr.length;


    let sum = 0;

    for (let i = 0; i < k; i++) {
        sum += arr[i];
    }
    let maxSum = sum;
    for (let i = k; i < n; i++) {
        sum -= arr[i - k];
        sum += arr[i]
        maxSum = Math.max(maxSum, sum);
    }

    return maxSum/k;

}

const arr = [100, 200, 300, 400]
const k = 2
console.log(findMaxAverage(arr, k))