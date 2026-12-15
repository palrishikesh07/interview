const nestedArray = [1,[2,3,[4,5]],6,[7,[8,[9]]]];

const flatternArray = nestedArray.flat(Infinity)
console.log(flatternArray)


function getFlatternArray (arr){
    let result = []
    for(let arrValue of arr){
        // console.log(arrValue)
        if(Array.isArray(arrValue)){
            result = result.concat(getFlatternArray(arrValue))
        }
        else{
            result.push(arrValue)
        }
    }
    return result;
}

// console.log(getFlatternArray(nestedArray))

 const result = []
function getFlatArray(arr){
   
    for(let i=0; i< arr.length; i++){
        if(Array.isArray(arr[i])){
            getFlatArray(arr[i])
        }
        else{
            result.push(arr[i])
        }
    }
    return result;

}

console.log(getFlatArray(nestedArray))

