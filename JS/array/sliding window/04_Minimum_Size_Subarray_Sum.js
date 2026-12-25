



function minSubArrayLen(target,nums){
    const n = nums.length;

    let minLen = Infinity;

    let windowSum =0;

    let start = 0

    for(let i=0; i<n; i++){
        windowSum +=nums[i];


        while(windowSum >= target){
            // Find minLength
            minLen = Math.min(minLen, i - start + 1)

            windowSum -= nums[start];
            start++;
        }

    }
    return minLen == Infinity ? 0 : minLen
}







// const target = 7;
// const nums = [2, 3, 1, 2, 4, 3]; // 2    

const target = 11;
const nums = [1, 1, 1, 1, 1, 1, 1, 1]; // 0

console.log(minSubArrayLen(target,nums));