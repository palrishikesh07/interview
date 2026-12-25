//Find duplicate elements in an array
const arr = [2, 2, 1, 1, 4, 4, 5, 5, 10]

function getDuplicateElemnet(arr){
    const n = arr.length;
    const obj={};
    const result = [];

    arr.forEach(element => {
        obj[element] = obj[element] + 1 || 1
    });
    
    for(let keys in obj){
        if(obj[keys] == 1){
            result.push(parseInt(keys))
        }
    }
    return result;
}
console.log(getDuplicateElemnet(arr))