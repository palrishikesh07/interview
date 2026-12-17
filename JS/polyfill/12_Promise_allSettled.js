// Interview definition: Promise.allSettled() waits until every promise is completed, whether fulfilled or rejected. It never rejects because of an individual promise failure.

// Memory trick: All Settled = Wait for ALL, collect SUCCESS + FAILURE.


const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise((resolve, reject) => {
    setTimeout(resolve, 100, "foo")// or below

    //  setTimeout(() => {
    //     resolve("foo");
    // }, 100);
})
const promiseFailed = new Promise((_, reject) => {
    reject("Custom failed promised")
}).catch(() => { })



Promise.customAll = function (values) {

    return new Promise((resolve, reject) => {

        if (values.length == 0) {
            resolve([])
            return;
        }

        const output = []
        let completed = 0

        values.forEach((element, index) => {
            Promise.resolve(element)
                .then(result => {
                    output[index] = {
                        status: "fulfilled",
                        value: result
                    };
                    completed++
                    if (completed == values.length) {
                        resolve(output);
                    }
                })
                .catch((error) => {
                    output[index] = {
                        status: "rejected",
                        reason: error
                    }
                })
                .finally(()=>{
                    completed++
                    if(completed == values.length){
                        resolve(output)
                    }
                })
        })


    });

}



Promise.customAll([promise1, promise3]).then((value) => {
    console.log(value);
})
    .catch((err) => console.log(err))