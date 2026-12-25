//Find missing numbers
const arr = [1, 2, 3, 4];


function findMissing(arr) {
    const sortedArray  =arr.sort((a,b)=>a-b);
    const n = arr.length;
    for(let i = 0;i <n;i++){
        const currentValue = arr[i];
        if(currentValue + 1 != arr[i+1]){
            return currentValue+1
        }
    }
    return -1;

}

console.log(findMissing(arr));