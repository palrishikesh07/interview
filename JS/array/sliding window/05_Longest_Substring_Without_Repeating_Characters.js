//Longest Substring Without Repeating Characters
// Input: s = "abcabcbb"
// Output: 3
// Explanation: The answer is "abc", with the length of 3. Note that "bca" and "cab" are also correct answers.





function lengthOfLongestSubstring(s) {
    const windowSet = new Set();
    let left = 0;
    let maxLength = 0
    const n = s.length;

    for (let i = 0; i < n; i++) {
        const char = s[i];

        // Duplicate found: shrink window from left

        while(windowSet.has(char)){
            windowSet.delete(s[left]);
            left++;
        }

        windowSet.add(char);

        maxLength = Math.max(maxLength,i - left + 1);

    }
    return maxLength;
}



const s = "abcabcbb";
console.log(lengthOfLongestSubstring(s))