//Find first non-repeating character


function firstNonRepeating(str) {
        let map  = new Map();
         // Step 1: Count character frequency

         for(let char of str){
            map.set(char,(map.get(char) || 0) + 1)
         }

         // Step 2: Find first non-repeating character

         for(let char of str){
            if(map.get(char) == 1){
                return char;
            }
         }

         return null;

}


const str = "aabbcde";

console.log(firstNonRepeating(str))