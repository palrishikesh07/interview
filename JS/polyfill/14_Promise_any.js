// Interview definition: Promise.any() returns the first fulfilled promise. It ignores rejected promises. If all promises reject, it rejects with an AggregateError.
// Memory trick: ANY = First SUCCESS wins.

Promise.customAny = function (values) {
    return new Promise((resolve, reject) => {
        if (values.length == 0) {
            reject(new AggregateError([], "All promises were rejected"));
            return;
        }

        const errors = [];
        let rejectedCount = 0;

        values.forEach((element,index) => {
            
            Promise.resolve(element)
            .then(resolve)
            .catch((error)=>{
                errors[index] = error
                rejectedCount++;

                if(rejectedCount == values.length){
                    reject(new AggregateError(error,"All promises were rejected"))
                }
            })
        });


    })
}

const result = await Promise.customAny([
    Promise.reject("API 1 Failed"),
    Promise.resolve("API 2 Success"),
    Promise.resolve("API 3 Success")
]);

console.log(result);

// API 2 Success