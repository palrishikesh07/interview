//Reverse a string

const str = "abcdefgh";


function reverseString(str) {
    const strArray = str.split("");
    const n = strArray.length;
    console.log(strArray)
    const resultArray = []

    for (let i = n; i >= 0; i--) {
        resultArray.push(strArray[i]);
    }

    return resultArray.join("")

}



console.log(reverseString(str));