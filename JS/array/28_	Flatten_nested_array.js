//



function getFlatArray(arr){
    let result = []

    for(let i=0; i<arr.length; i++){
        if(Array.isArray(arr[i])){
            // result = result.concat(getFlatArray(arr[i]))
            // result.push(...getFlatArray(arr[i]))
        }
        else{
            result.push(arr[i])
        }
    }

    return result;
}






const arr = [1, [2, 3], [4, [5, 6]], 7];
// console.log(getFlatArray(arr))


function flatArrayByReducer(arr){
    const result = arr.reduce((acc,value)=>{
        if(Array.isArray(value)){
            return acc.concat(flatArrayByReducer(value))
        }
        return acc.concat(value)
    },[])

    return result;
}

console.log(flatArrayByReducer(arr))


