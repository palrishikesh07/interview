// Problem: Given an array of positive numbers and a positive number k, 
// find the maximum sum of any contiguous subarray of size k.

// Pattern: Fixed-size window.
// Approach: Expand the window by adding elements until it reaches size k. Once reached, record the max sum, subtract the element leaving the window (arr[i - k + 1]), 
// and slide forward.






function maxSubarraySum(arr,k){
    const n = arr.length;
    let sum=0;
    
    for(let i=0;i<k; i++){
        sum +=arr[i]
    }
    let maxSum = sum;

    for(let i=k;i<n; i++ ){
        sum -=arr[i-k];
        sum +=arr[i]
        maxSum = Math.max(maxSum, sum);
    }

    return maxSum;
}


const arr = [100, 200, 300, 400]
const k = 2
console.log(maxSubarraySum(arr,k))