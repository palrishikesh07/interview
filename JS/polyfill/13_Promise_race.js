// Interview definition: Promise.race() settles as soon as the first promise settles. It can either resolve or reject.
// Memory trick: Race = First FINISH wins, not first SUCCESS.


Promise.customRace = function (values) {
    return new Promise((resolve, reject) => {
        values.forEach((element) => {
            Promise.resolve(element)
                .then(resolve)
                .catch(reject)
        })
    })
}


try {
    const result = await Promise.customRace([
        new Promise((_,reject )=>
            setTimeout(() => reject("API 1"), 200)
        ),

        new Promise(resolve =>
            setTimeout(() => resolve("API 2"), 1000)
        )
    ]);

    console.log(result); // API 2
} catch (error) {
    console.log("error: ",error)
}