
// functionName.apply(thisArg, [arg1, arg2, arg3]);
// Remember:
// - First parameter → Object that becomes this.
// - Second parameter → Array of arguments.
// - Function executes immediately.

const myName = {
    firstName: "Rishi",
    lastName: "Pal"
}

function printName(city, country) {
    console.log(`${this.firstName} ${this.lastName}, ${city} - ${country}`);
}
// apply
printName.apply(myName, ["Mumbai", "India"]);





// Sample like call prototype just change ...arg parameter

Function.prototype.customApply=function(context,args){
    context = context || globalThis
    const key = Symbol();

    context[key] = this;

    const result = context[key](...(args || [])); // Incase if empty value is there
    delete context[key];
    return result;
}

printName.customApply(myName, ["Mumbai", "India"]);








