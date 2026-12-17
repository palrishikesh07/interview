# JavaScript Array DSA Interview Preparation

## 20 Core Problems + Solutions + Complexity + Quizzes + Follow-up Questions

**Language:** JavaScript (ES6+)\
**Level:** Easy to Medium\
**Goal:** Build interview-ready problem-solving skills using loops,
sorting, `Set`, `Map`, two pointers, sliding window, and Kadane's
algorithm.

------------------------------------------------------------------------

## How to use this guide

For every problem:

1.  Explain the problem in your own words.
2.  Work through the sample input manually.
3.  Write a brute-force solution first where appropriate.
4.  Write the improved solution.
5.  State time and space complexity.
6.  Test edge cases: empty arrays, one element, duplicates, negative
    numbers, and already sorted input.
7.  Practise explaining why the algorithm works.

> Interview habit: clarify whether duplicates are allowed, whether the
> result must contain distinct values, whether the input can be
> modified, and what to return when no answer exists.

------------------------------------------------------------------------

# Part 1 --- Core 20 Questions

## 1. Find the Second Largest Distinct Element

**Problem:** Return the second largest distinct number in an array.
Return `null` if it does not exist.

**Input:** `[10, 5, 20, 8, 20, 15]`\
**Output:** `15`

### Approach A: Sorting

``` javascript
function secondLargest(arr) {
  const sorted = [...new Set(arr)].sort((a, b) => b - a);
  return sorted.length >= 2 ? sorted[1] : null;
}

console.log(secondLargest([10, 5, 20, 8, 20, 15])); // 15
```

**Complexity:** Time `O(n log n)`; space `O(n)`.

### Approach B: One pass

``` javascript
function secondLargestOnePass(arr) {
  let largest = -Infinity;
  let second = -Infinity;

  for (const num of arr) {
    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num < largest && num > second) {
      second = num;
    }
  }

  return second === -Infinity ? null : second;
}
```

**Complexity:** Time `O(n)`; extra space `O(1)`.

**Interview follow-ups** - Find the third largest distinct element. -
Find the second smallest element. - Return the largest `k` distinct
elements. - How would you handle an array containing only duplicates?

------------------------------------------------------------------------

## 2. Find the Missing Number from 1 to N

**Problem:** An array contains distinct numbers from `1` to `n`, with
exactly one number missing. Find it.

**Input:** `arr = [1, 2, 4, 5, 6], n = 6`\
**Output:** `3`

### Sum approach

``` javascript
function missingNumber(arr, n) {
  const expected = (n * (n + 1)) / 2;
  const actual = arr.reduce((sum, num) => sum + num, 0);
  return expected - actual;
}

console.log(missingNumber([1, 2, 4, 5, 6], 6)); // 3
```

**Complexity:** Time `O(n)`; extra space `O(1)`.

**Important assumption:** The input has exactly one missing value and no
duplicates or out-of-range values.

**Interview follow-ups** - What if the array contains duplicates? - What
if two numbers are missing? - Find the missing number when values range
from `0` to `n`. - Can XOR solve this problem?

------------------------------------------------------------------------

## 3. Remove Duplicates from an Array

**Problem:** Return a new array containing each value once.

**Input:** `[1, 2, 2, 3, 4, 4, 5]`\
**Output:** `[1, 2, 3, 4, 5]`

### Set approach

``` javascript
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
```

### Loop approach

``` javascript
function removeDuplicatesLoop(arr) {
  const result = [];

  for (const num of arr) {
    if (!result.includes(num)) {
      result.push(num);
    }
  }

  return result;
}
```

**Complexity:** Set approach is typically `O(n)` time and `O(n)` space.
The `includes` approach is `O(n²)` time in the worst case.

**Interview follow-ups** - Remove duplicates from a sorted array
in-place. - Preserve the original order. - Return only the values that
occur exactly once. - Remove duplicate objects based on an `id`
property.

------------------------------------------------------------------------

## 4. Find Duplicate Elements

**Problem:** Return each number that appears more than once, only once
in the result.

**Input:** `[1, 2, 3, 2, 4, 5, 1]`\
**Output:** `[2, 1]`

``` javascript
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();

  for (const num of arr) {
    if (seen.has(num)) {
      duplicates.add(num);
    } else {
      seen.add(num);
    }
  }

  return [...duplicates];
}

console.log(findDuplicates([1, 2, 3, 2, 4, 5, 1]));
```

**Complexity:** Time `O(n)` average; space `O(n)`.

**Interview follow-ups** - Return the first duplicate. - Return all
duplicates with their occurrence counts. - Find duplicates without using
`Set`. - Find the one repeated number when the array contains numbers
from `1` to `n`.

------------------------------------------------------------------------

## 5. Move All Zeros to the End

**Problem:** Move all zeros to the end while preserving the relative
order of non-zero values.

**Input:** `[0, 1, 0, 3, 12]`\
**Output:** `[1, 3, 12, 0, 0]`

### Two-pointer approach

``` javascript
function moveZeros(arr) {
  let insertIndex = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      [arr[insertIndex], arr[i]] = [arr[i], arr[insertIndex]];
      insertIndex++;
    }
  }

  return arr;
}

console.log(moveZeros([0, 1, 0, 3, 12]));
```

**Complexity:** Time `O(n)`; extra space `O(1)`. This implementation
modifies the input array.

**Interview follow-ups** - Move all negative numbers to the beginning. -
Move zeros to the beginning. - Preserve order without modifying the
input. - Move all occurrences of a chosen value to the end.

------------------------------------------------------------------------

## 6. Find Maximum and Minimum

**Problem:** Find the smallest and largest values in an array.

**Input:** `[4, 2, 9, 1, 7]`\
**Output:** `{ min: 1, max: 9 }`

``` javascript
function findMinMax(arr) {
  if (arr.length === 0) return null;

  let min = arr[0];
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) min = arr[i];
    if (arr[i] > max) max = arr[i];
  }

  return { min, max };
}

console.log(findMinMax([4, 2, 9, 1, 7]));
```

**Complexity:** Time `O(n)`; extra space `O(1)`.

**Interview follow-ups** - Find the second maximum and second minimum. -
Find min and max with fewer comparisons. - Find the maximum difference
between two elements. - Find the maximum and minimum in a matrix.

------------------------------------------------------------------------

## 7. Reverse an Array Without `reverse()`

**Problem:** Reverse an array in-place without using the built-in
`reverse()` method.

**Input:** `[1, 2, 3, 4, 5]`\
**Output:** `[5, 4, 3, 2, 1]`

``` javascript
function reverseArray(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }

  return arr;
}

console.log(reverseArray([1, 2, 3, 4, 5]));
```

**Complexity:** Time `O(n)`; extra space `O(1)`.

**Interview follow-ups** - Reverse a string. - Reverse only the vowels
in a string. - Reverse an array in groups of `k`. - Rotate an array
using reversal.

------------------------------------------------------------------------

## 8. Check Whether Two Arrays Are Equal

**Problem:** Check whether two arrays contain the same values with the
same frequencies, regardless of order.

**Input:** `[1, 2, 2, 3]` and `[2, 3, 2, 1]`\
**Output:** `true`

``` javascript
function areArraysEqual(a, b) {
  if (a.length !== b.length) return false;

  const counts = new Map();

  for (const value of a) {
    counts.set(value, (counts.get(value) || 0) + 1);
  }

  for (const value of b) {
    if (!counts.has(value)) return false;

    counts.set(value, counts.get(value) - 1);

    if (counts.get(value) < 0) return false;
  }

  return true;
}

console.log(areArraysEqual([1, 2, 2, 3], [2, 3, 2, 1]));
```

**Complexity:** Time `O(n)` average; space `O(n)`.

**Note:** This implementation compares primitive values using `Map` key
identity. Nested arrays and objects need a defined deep-equality rule.

**Interview follow-ups** - Compare arrays in the same order. - Compare
arrays of objects by `id`. - Check whether one array is a permutation of
another. - Compare two strings to check whether they are anagrams.

------------------------------------------------------------------------

## 9. Find the Frequency of Each Element

**Problem:** Count how many times each number appears.

**Input:** `[1, 2, 2, 3, 3, 3]`\
**Output:** `1 → 1, 2 → 2, 3 → 3`

``` javascript
function frequencyCount(arr) {
  const frequency = new Map();

  for (const num of arr) {
    frequency.set(num, (frequency.get(num) || 0) + 1);
  }

  return Object.fromEntries(frequency);
}

console.log(frequencyCount([1, 2, 2, 3, 3, 3]));
```

**Complexity:** Time `O(n)` average; space `O(n)`.

**Interview follow-ups** - Find the most frequent element. - Find the
least frequent element. - Find the first non-repeating element. - Find
the top `k` frequent elements. - Count character frequency in a string.

------------------------------------------------------------------------

## 10. Merge Two Sorted Arrays

**Problem:** Merge two sorted arrays into one sorted array.

**Input:** `[1, 3, 5]` and `[2, 4, 6]`\
**Output:** `[1, 2, 3, 4, 5, 6]`

### Two-pointer approach

``` javascript
function mergeSortedArrays(a, b) {
  let i = 0;
  let j = 0;
  const result = [];

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i]);
      i++;
    } else {
      result.push(b[j]);
      j++;
    }
  }

  while (i < a.length) {
    result.push(a[i]);
    i++;
  }

  while (j < b.length) {
    result.push(b[j]);
    j++;
  }

  return result;
}

console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));
```

**Complexity:** Time `O(n + m)`; space `O(n + m)` for the result.

**Interview follow-ups** - Merge two arrays without creating a third
array. - Merge two sorted linked lists. - Find the median of two sorted
arrays. - Merge overlapping intervals.

------------------------------------------------------------------------

## 11. Longest Consecutive Sequence

**Problem:** Find the length of the longest sequence of consecutive
integers. The values do not need to be adjacent in the original array.

**Input:** `[4, 3, 8, 1, 2, 6, 100, 9]`\
**Output:** `4` because `[1, 2, 3, 4]` is the longest sequence.

### Approach A: Sorting (similar to the sorting and loop approach)

``` javascript
function longestConsecutiveSorting(arr) {
  if (arr.length === 0) return 0;

  const sorted = [...arr].sort((a, b) => a - b);

  let maxCount = 1;
  let count = 1;

  for (let i = 0; i < sorted.length - 1; i++) {
    if (sorted[i + 1] === sorted[i]) {
      continue; // Ignore duplicates without breaking the sequence
    }

    if (sorted[i + 1] === sorted[i] + 1) {
      count++;
    } else {
      maxCount = Math.max(maxCount, count);
      count = 1;
    }
  }

  return Math.max(maxCount, count);
}

console.log(longestConsecutiveSorting([4, 3, 8, 1, 2, 6, 100, 9])); // 4
console.log(longestConsecutiveSorting([5, 6, 1, 2, 8, 9, 7])); // 5
```

**Complexity:** Time `O(n log n)`; space `O(n)` for the copied array and
sorting storage.

### Approach B: Set (optimized)

``` javascript
function longestConsecutive(arr) {
  const values = new Set(arr);
  let longest = 0;

  for (const num of values) {
    if (!values.has(num - 1)) {
      let current = num;
      let count = 1;

      while (values.has(current + 1)) {
        current++;
        count++;
      }

      longest = Math.max(longest, count);
    }
  }

  return longest;
}
```

**Complexity:** Average time `O(n)`; space `O(n)`.

**Interview follow-ups** - Return the actual longest sequence, not only
its length. - Find the longest increasing subsequence (different
problem). - Handle negative integers. - Explain why sorting is
`O(n log n)` and the Set approach is average `O(n)`.

------------------------------------------------------------------------

## 12. Find the Intersection of Two Arrays

**Problem:** Return unique values present in both arrays.

**Input:** `[1, 2, 2, 3]`, `[2, 3, 4]`\
**Output:** `[2, 3]`

``` javascript
function intersection(a, b) {
  const setB = new Set(b);
  const result = new Set();

  for (const num of a) {
    if (setB.has(num)) {
      result.add(num);
    }
  }

  return [...result];
}

console.log(intersection([1, 2, 2, 3], [2, 3, 4]));
```

**Complexity:** Average time `O(n + m)`; space `O(m + k)`.

**Interview follow-ups** - Return intersection including duplicate
occurrences. - Find intersection of three arrays. - Find common values
in multiple sorted arrays. - Find common elements in two strings.

------------------------------------------------------------------------

## 13. Find the Union of Two Arrays

**Problem:** Return all distinct values from both arrays.

**Input:** `[1, 2, 2, 3]`, `[2, 3, 4]`\
**Output:** `[1, 2, 3, 4]`

``` javascript
function union(a, b) {
  return [...new Set([...a, ...b])];
}

console.log(union([1, 2, 2, 3], [2, 3, 4]));
```

**Complexity:** Average time `O(n + m)`; space `O(n + m)`.

**Interview follow-ups** - Find union without using `Set`. - Find union
of sorted arrays. - Find symmetric difference (values present in one
array but not both).

------------------------------------------------------------------------

## 14. Find a Pair Whose Sum Equals the Target (Two Sum)

**Problem:** Return the indices of two different elements whose sum
equals the target. Assume exactly one solution exists.

**Input:** `nums = [2, 7, 11, 15], target = 9`\
**Output:** `[0, 1]`

### Brute force

``` javascript
function twoSumBrute(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }

  return [];
}
```

**Complexity:** Time `O(n²)`; extra space `O(1)`.

### Optimized Map approach

``` javascript
function twoSum(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(nums[i], i);
  }

  return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
```

**Complexity:** Average time `O(n)`; space `O(n)`.

**Interview follow-ups** - Return all valid pairs. - Return the values
instead of indices. - Solve Two Sum when the array is sorted. - Find
three numbers whose sum equals a target (3Sum).

------------------------------------------------------------------------

## 15. Find the Largest Three Distinct Elements

**Problem:** Return the three largest distinct numbers in descending
order.

**Input:** `[10, 4, 3, 50, 23, 90, 90]`\
**Output:** `[90, 50, 23]`

``` javascript
function largestThree(arr) {
  const unique = [...new Set(arr)].sort((a, b) => b - a);
  return unique.slice(0, 3);
}

console.log(largestThree([10, 4, 3, 50, 23, 90, 90]));
```

**Complexity:** Time `O(n log n)`; space `O(n)`.

**Interview follow-ups** - Find the top `k` elements. - Find the third
largest without sorting. - Find the `k`th largest element. - Find the
top `k` frequent elements.

------------------------------------------------------------------------

## 16. Maximum Consecutive Ones

**Problem:** Find the maximum number of consecutive `1`s in a binary
array.

**Input:** `[1, 1, 0, 1, 1, 1]`\
**Output:** `3`

``` javascript
function findMaxConsecutiveOnes(nums) {
  let count = 0;
  let maxCount = 0;

  for (const num of nums) {
    if (num === 1) {
      count++;
      maxCount = Math.max(maxCount, count);
    } else {
      count = 0;
    }
  }

  return maxCount;
}

console.log(findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1])); // 3
```

**Complexity:** Time `O(n)`; extra space `O(1)`.

**Interview follow-ups** - Find maximum consecutive zeros. - Find the
longest run of the same number. - Find the longest sequence after
flipping at most one zero. - Find the longest substring without
repeating characters.

------------------------------------------------------------------------

## 17. Best Time to Buy and Sell Stock

**Problem:** Given daily stock prices, choose one day to buy and a later
day to sell. Return the maximum possible profit. If no profit is
possible, return `0`.

**Input:** `[7, 1, 5, 3, 6, 4]`\
**Output:** `5` (buy at `1`, sell at `6`)

``` javascript
function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;

  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    maxProfit = Math.max(maxProfit, price - minPrice);
  }

  return maxProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
```

**Complexity:** Time `O(n)`; extra space `O(1)`.

**Interview follow-ups** - Allow unlimited buy/sell transactions. -
Allow at most two transactions. - Add a cooldown day after selling. -
Explain why buying and selling order matters.

------------------------------------------------------------------------

## 18. Rotate an Array to the Right by K Positions

**Problem:** Rotate an array right by `k` positions.

**Input:** `nums = [1, 2, 3, 4, 5], k = 2`\
**Output:** `[4, 5, 1, 2, 3]`

### Reversal approach

``` javascript
function rotateArray(nums, k) {
  const n = nums.length;
  if (n === 0) return nums;

  k = k % n;

  function reverse(left, right) {
    while (left < right) {
      [nums[left], nums[right]] = [nums[right], nums[left]];
      left++;
      right--;
    }
  }

  reverse(0, n - 1);
  reverse(0, k - 1);
  reverse(k, n - 1);

  return nums;
}

console.log(rotateArray([1, 2, 3, 4, 5], 2));
```

**Complexity:** Time `O(n)`; extra space `O(1)`. The input is modified.

**Interview follow-ups** - Rotate to the left by `k`. - Rotate a
string. - Rotate a matrix by 90 degrees. - Solve using an extra array
and compare the space complexity.

------------------------------------------------------------------------

## 19. Sort an Array Containing Only 0, 1 and 2

**Problem:** Sort an array containing only `0`, `1`, and `2` without
using a built-in sort.

**Input:** `[2, 0, 2, 1, 1, 0]`\
**Output:** `[0, 0, 1, 1, 2, 2]`

### Dutch National Flag algorithm

``` javascript
function sortColors(nums) {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;

  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }

  return nums;
}

console.log(sortColors([2, 0, 2, 1, 1, 0]));
```

**Complexity:** Time `O(n)`; extra space `O(1)`.

**Interview follow-ups** - Explain the roles of `low`, `mid`, and
`high`. - Why does `mid` not increment in the `2` case? - Sort an array
of only two distinct values. - Partition negative and positive values.

------------------------------------------------------------------------

## 20. Maximum Subarray Sum (Kadane's Algorithm)

**Problem:** Find the largest sum of a contiguous, non-empty subarray.

**Input:** `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`\
**Output:** `6` from `[4, -1, 2, 1]`

``` javascript
function maxSubArray(nums) {
  if (nums.length === 0) return 0;

  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
```

**Complexity:** Time `O(n)`; extra space `O(1)`.

**Important:** Initializing both sums with the first element handles
arrays containing only negative numbers.

**Interview follow-ups** - Return the actual subarray, not just its
sum. - Find the minimum subarray sum. - Find the maximum circular
subarray sum. - Explain Kadane's algorithm using a dry run.

------------------------------------------------------------------------

# Part 2 --- Important Patterns to Remember

  -----------------------------------------------------------------------
  Pattern                 How to recognise it     Questions
  ----------------------- ----------------------- -----------------------
  Sorting                 Order makes comparison  1, 11, 15
                          easier                  

  Hash Map                Need counts, indices,   8, 9, 14
                          or quick lookup         

  Set                     Need uniqueness or      3, 4, 11, 12, 13
                          membership checks       

  Two Pointers            Compare or process from 5, 7, 10, 19
                          two positions           

  Sliding Window          Work with a contiguous  16 and related problems
                          range                   

  Greedy                  Make a locally useful   17
                          choice while scanning   

  Kadane                  Maximum sum over a      20
                          contiguous subarray     

  Math                    Use a known sum or      2
                          arithmetic property     
  -----------------------------------------------------------------------

## JavaScript methods worth knowing

``` javascript
// Numeric ascending sort (always provide a comparator)
arr.sort((a, b) => a - b);

// Numeric descending sort
arr.sort((a, b) => b - a);

// Remove duplicates
[...new Set(arr)];

// Frequency map
const map = new Map();
map.set(value, (map.get(value) || 0) + 1);

// Check membership
set.has(value);

// Maximum of two values
Math.max(a, b);

// Swap two array values
[arr[i], arr[j]] = [arr[j], arr[i]];

// Create a shallow copy
const copy = [...arr];

// Sum an array
const total = arr.reduce((sum, value) => sum + value, 0);
```

**Common mistake:** JavaScript's default `sort()` compares values as
strings. Use `(a, b) => a - b` for numeric ascending order.

------------------------------------------------------------------------

# Part 3 --- Extra Related Interview Questions

Try these after completing the 20 core problems. They extend the same
patterns.

## A. Array and sorting

1.  Find the `k`th largest element.
2.  Find the first missing positive integer.
3.  Merge overlapping intervals.
4.  Find the minimum number of swaps to sort an array.
5.  Find the majority element (appears more than `n / 2` times).
6.  Find the leaders in an array (greater than all elements to their
    right).

## B. Hash Map and Set

7.  Group anagrams together.
8.  Find the first non-repeating character.
9.  Find the longest substring without repeating characters.
10. Find all pairs with a given difference.
11. Find the longest subarray with sum `k`.
12. Find the top `k` frequent elements.

## C. Two pointers and sliding window

13. Two Sum II (sorted array).
14. 3Sum.
15. Container With Most Water.
16. Trapping Rain Water.
17. Maximum sum of a subarray of size `k`.
18. Minimum size subarray sum.
19. Maximum number of vowels in a substring of length `k`.
20. Minimum Window Substring.

## D. Greedy and dynamic programming

21. Jump Game.
22. Maximum product subarray.
23. Climbing Stairs.
24. House Robber.
25. Coin Change.

------------------------------------------------------------------------

# Part 4 --- Interview Quiz

Try to answer without running the code. Answers are in Part 5.

### Q1. Numeric sorting

What is the output?

``` javascript
console.log([10, 2, 30, 4].sort());
```

A. `[2, 4, 10, 30]`\
B. `[10, 2, 30, 4]`\
C. `[10, 2, 30, 4]` in numeric ascending order\
D. `[30, 10, 4, 2]`

### Q2. Set

What does this return?

``` javascript
console.log([...new Set([1, 2, 2, 3, 1])]);
```

A. `[1, 2, 2, 3, 1]`\
B. `[1, 2, 3]`\
C. `[2, 1, 3]`\
D. `[1, 3]`

### Q3. Two Sum

For `nums = [3, 2, 4]` and `target = 6`, which indices are returned by
the standard left-to-right Map solution?

A. `[0, 1]`\
B. `[0, 2]`\
C. `[1, 2]`\
D. `[2, 2]`

### Q4. Complexity

What is the time complexity of comparing every pair using two nested
loops over an array of length `n`?

A. `O(1)`\
B. `O(log n)`\
C. `O(n)`\
D. `O(n²)`

### Q5. Two pointers

In the array reversal algorithm, when should the loop stop?

A. `left < right` becomes false\
B. `left === 0`\
C. `right === 0`\
D. The middle value is zero

### Q6. Frequency

Which data structure is a natural choice for counting how many times
each value occurs?

A. Stack\
B. Map\
C. Queue\
D. Linked list

### Q7. Maximum consecutive ones

What is the output?

``` javascript
findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1, 0, 1]);
```

A. `2`\
B. `3`\
C. `4`\
D. `5`

### Q8. Kadane

What should the initial `maxSum` be for a non-empty array when all
values might be negative?

A. `0`\
B. `1`\
C. The first array element\
D. `Infinity`

### Q9. Duplicate handling

In a sorted consecutive-sequence solution, why should equal adjacent
values be skipped?

A. They increase the sequence length\
B. They should not break a consecutive sequence\
C. They must be moved to the end\
D. They should be converted to strings

### Q10. Sliding window

A fixed-size sliding window moves one position to the right. Which
operation normally updates its sum efficiently?

A. Recalculate the entire array sum\
B. Add the incoming value and subtract the outgoing value\
C. Sort the window\
D. Reverse the array

### Q11. True or False

JavaScript's `sort((a, b) => a - b)` sorts numbers in ascending numeric
order.

### Q12. True or False

A Set can store duplicate primitive values as separate entries.

### Q13. Multiple select

Which problems can commonly use a Map or object for fast lookup?

A. Two Sum\
B. Frequency Counter\
C. Reverse an array in-place\
D. First non-repeating character

### Q14. Multiple select

Which are typical `O(n)` time solutions?

A. Find maximum and minimum with one loop\
B. Sort an array with comparison sorting\
C. Move zeros with two pointers\
D. Count frequencies using a Map

### Q15. Output tracing

What is printed?

``` javascript
let count = 1;

for (const num of [1, 1, 0, 1]) {
  if (num === 1) {
    count++;
  } else {
    count = 1;
  }
}

console.log(count);
```

A. `1`\
B. `2`\
C. `3`\
D. `4`

------------------------------------------------------------------------

# Part 5 --- Quiz Answer Key and Explanations

1.  **A is not correct; the actual default sort result is
    `[10, 2, 30, 4]`.** JavaScript sorts as strings by default. The
    numeric ascending form requires `(a, b) => a - b`. The listed
    options intentionally include the same output twice; use this as a
    reminder to inspect the exact output rather than rely on the option
    wording.
2.  **B** --- Set keeps unique values and preserves their
    first-insertion order.
3.  **C** --- `2 + 4 = 6`, at indices `1` and `2`.
4.  **D** --- Each element may be compared with every other element.
5.  **A** --- Stop when the two pointers meet or cross.
6.  **B** --- Map stores a value and its count.
7.  **B** --- The longest run is three ones.
8.  **C** --- Starting from the first element correctly handles
    all-negative arrays.
9.  **B** --- A duplicate is not a gap in the consecutive values.
10. **B** --- Remove the outgoing value and add the incoming value.
11. **True** --- The numeric comparator sorts in ascending order.
12. **False** --- Set entries are unique.
13. **A, B, D** --- These need lookup or counting. Reversing an array
    in-place uses two pointers.
14. **A, C, D** --- Each can be done in linear time. Comparison sorting
    is generally `O(n log n)`.
15. **D** --- This code does not reset after the final run and
    increments `count` for each `1`; it prints `3`, not `4`. Therefore
    the correct answer is **C**. This question is a useful reminder to
    trace the code carefully.

------------------------------------------------------------------------

# Part 6 --- Extra Output-Based JavaScript Practice

Predict the output before running each snippet.

## Output 1 --- Array mutation

``` javascript
const arr = [1, 2, 3];
const result = arr;
result.push(4);

console.log(arr);
```

**Question:** Why does the original array change?

## Output 2 --- Shallow copy

``` javascript
const arr = [1, 2, 3];
const copy = [...arr];
copy.push(4);

console.log(arr);
console.log(copy);
```

**Question:** How is this different from assigning `const copy = arr`?

## Output 3 --- Map

``` javascript
const map = new Map();
map.set(1, "one");
map.set(1, "ONE");

console.log(map.size);
console.log(map.get(1));
```

**Question:** What happens when the same key is set twice?

## Output 4 --- Sort

``` javascript
console.log([3, 11, 2, 20].sort((a, b) => a - b));
```

**Question:** Why is the comparator needed?

## Output 5 --- Reduce

``` javascript
const result = [1, 2, 3, 4].reduce((sum, num) => sum + num, 0);
console.log(result);
```

**Question:** What does the initial value `0` do?

------------------------------------------------------------------------

# Part 7 --- Edge Cases Checklist

Before submitting a coding problem, test:

-   Empty array: `[]`
-   Single element: `[5]`
-   All equal: `[2, 2, 2, 2]`
-   Already sorted: `[1, 2, 3, 4]`
-   Reverse sorted: `[4, 3, 2, 1]`
-   Negative values: `[-5, -2, -9]`
-   Zero values: `[0, 0, 1, 0]`
-   Duplicates: `[1, 2, 2, 3, 3]`
-   Large values and array sizes
-   No valid answer, if the problem permits it

------------------------------------------------------------------------

# Part 8 --- 14-Day Practice Plan

  Day   Topics                 Practice
  ----- ---------------------- ---------------------------------------
  1     Basic loops            Questions 1 and 6
  2     Sorting                Questions 1, 11 and 15
  3     Set                    Questions 3, 4 and 13
  4     Map and frequency      Questions 8 and 9
  5     Two pointers           Questions 5 and 7
  6     Two pointers           Questions 10 and 19
  7     Revision               Re-solve questions 1--10
  8     Consecutive sequence   Question 11
  9     Hash Map               Questions 12 and 14
  10    Sliding window         Question 16 and extra questions
  11    Greedy                 Question 17
  12    Array rotation         Question 18
  13    Kadane                 Question 20
  14    Mock interview         Solve 3 random problems in 60 minutes

## Daily routine (around 3 hours)

-   20 minutes: Revise the pattern.
-   40 minutes: Understand and dry-run examples.
-   60 minutes: Solve two problems independently.
-   30 minutes: Optimise and analyse complexity.
-   20 minutes: Practise explaining solutions aloud.
-   10 minutes: Record mistakes and revise them.

------------------------------------------------------------------------

# Part 9 --- How to Explain a Coding Solution in an Interview

Use this structure:

1.  **Clarify:** "Can the input contain duplicates or negative numbers?"
2.  **Approach:** "I will first explain a straightforward solution, then
    optimise it."
3.  **Data structure:** Explain why you selected an array, Set, or Map.
4.  **Dry run:** Walk through a small example.
5.  **Code:** Write clean, readable JavaScript.
6.  **Complexity:** State time and auxiliary space complexity.
7.  **Edge cases:** Explain how your code handles empty input,
    duplicates, and boundary conditions.

## Common interview mistakes

-   Forgetting to reset a counter after a sequence breaks.
-   Forgetting to update the maximum after the loop.
-   Not handling duplicate values.
-   Using default JavaScript sorting for numbers.
-   Confusing a subsequence with a subarray.
-   Using `==` when strict comparison is appropriate.
-   Mutating the input when the interviewer expects it unchanged.
-   Giving complexity without explaining the loops and data structures.

------------------------------------------------------------------------

# Final Revision Checklist

-   [ ] I can solve all 20 core problems without looking at the code.
-   [ ] I can explain brute force and optimised approaches.
-   [ ] I understand `Map`, `Set`, and sorting.
-   [ ] I can identify when to use two pointers.
-   [ ] I understand fixed-size and variable-size sliding windows.
-   [ ] I can explain Kadane's algorithm.
-   [ ] I can dry-run code with duplicate and negative values.
-   [ ] I can explain time and space complexity.
-   [ ] I have completed the quiz and reviewed incorrect answers.
-   [ ] I have practised explaining at least five solutions aloud.

**Recommended order:** Complete Questions 1--10 first. Then move to
Questions 11--20. Do not memorise code; understand the pattern and be
able to rebuild the solution.
