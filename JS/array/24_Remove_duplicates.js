//Remove duplicates from an array


const arr = [2, 2, 1, 1, 4, 4, 5, 5, 10, 10]

function removeDuplicate(arr) {
    // return [... new Set(arr)]

    const n = arr.length;
    const resultArray = []

    for (let i = 0; i < n; i++) {
        if (!resultArray.includes(arr[i])) {
            resultArray.push(arr[i]);
        }
    }
    
    return resultArray;
}


console.log(removeDuplicate(arr));