//Check palindrome




function checkPalindrome(str){
    let left = 0
    let right = str.length-1;
    while(left < right){

        if(str[left] != str[right]){
            return false;
        }

        left++;
        right--;
    }
    return true;
}




const str = "madam"
console.log(checkPalindrome(str))


function isPalindrome(str){
    str  = str.toLowerCase().replace(/[^a-z0-9]/g,"");

       let left = 0
    let right = str.length-1;
    while(left < right){

        if(str[left] != str[right]){
            return false;
        }

        left++;
        right--;
    }
    return true;
}

console.log(isPalindrome("A man, a plan, a canal: Panama")); // true
console.log(isPalindrome("race a car"));                     // false
console.log(isPalindrome("Madam"));                          // true
console.log(isPalindrome("12321"));                          // true