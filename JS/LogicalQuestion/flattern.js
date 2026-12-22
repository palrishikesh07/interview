let arr = ["eat", "ate", "tea", "bat", "map", "pam"];
// Output:
// [
//   ["eat", "ate", "tea"],
//   ["bat"],
//   ["map", "pam"]
// ]
let obj = {};


for (const i of arr) {
    const sortedString = i.split("").sort().join("");

    if (obj[sortedString]) {
        obj[sortedString].push(i);
    }
    else {
        obj[sortedString] = [i];
    }

}

console.log("obj: " + JSON.stringify(obj,null,2));





function flatArr(arr){
    let result = []

    for(let i=0; i<arr.length; i++){
        if(Array.isArray(arr[i])){
            result = result.concat(flatArr(arr[i]))
            // result.push(...flatArr(arr[i]))
        }
        else{
            result.push(arr[i])
        }
    }
    return result;
}


const nestedArray = [1,[2,3,[4,5]],6,[7,[8,[9]]]];

console.log(flatArr(nestedArray))