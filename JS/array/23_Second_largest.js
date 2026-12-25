// 2nd Largest 
const arr = [2, 2, 1, 1, 4, 4, 5, 5, 10,10]

function get2ndlarest(arr){
    let n = arr.length;
    let firstLargest = arr[0]
    let secondLargest = - Infinity

    for(let i=1; i<n; i++){
        if(arr[i] > firstLargest){
            secondLargest = firstLargest
            firstLargest = arr[i]
        }
        else if(arr[i] > secondLargest && arr[i] != firstLargest){
            secondLargest = arr[i]
        }
    }

    return secondLargest;
}


console.log(get2ndlarest(arr))

