//Implement Promise.all


Promise.customAll = function(values){
    return new Promise((resolve,reject)=>{
        if(values.length == 0){
            resolve([]);
            return;
        }


        const output = []
        let completed = 0;

        values.forEach((element,index)=>{
            Promise.resolve(element).then(result=>{
                output[index] = result;
                completed++;
                if(completed == values.length){
                    resolve(output)
                }
            }).catch(reject)
        })

    })
}