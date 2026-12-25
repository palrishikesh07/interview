//	Implement custom map

Array.prototype.customMap=function(callback){
    const result = [];

    for(let i=0; i<this.length; i++){
        
        result.push(callback(this[i]))
    }
    return result;
}


const result = [1,2,3,4].customMap(element=>element*3)
console.log(result)