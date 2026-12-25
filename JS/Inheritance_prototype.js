const p1 = {
    xp1: "I am Inside P1",
    length: "custom length"
};


const p2 = {
    xp2: "I am inside P2",
    __proto__: p1
}

const p3 = {
    xp2: "I am inside P3",
    __proto__: p2
}

console.log(`P2: `, p2.xp2);
console.log(`P2: `, p2.xp1);
console.log(`P3: `, p3.xp1);

//
console.log(`P1: `, p1.length);
console.log(`P3: `, p3.length);


const person={
    greet(){
        console.log("Hello world")
    }
}


const user={
    name:"Rishi"
}


// Inherit properties and methods
Object.setPrototypeOf(user,person)


console.log(user.name)
user.greet();

console.log(Object.getPrototypeOf(person))
console.log(Object.getPrototypeOf(user))



