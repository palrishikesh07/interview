//The Observer Pattern is a behavioural design pattern where one object (Subject) 
// notifies multiple dependent objects (Observers) whenever its state changes.


const subscribers = []

function subscribe(callback){
    subscribers.push(callback);
}

function notify(message){
    subscribers.forEach(callback=>callback(message))
}

// Subscribe users

subscribe((msg)=>console.log("Rishi Received: ",msg))
subscribe((msg)=>console.log("Raj Received: ",msg))

notify("New video uploaded")



const sub =[]

function subs(callback){
    sub.push(callback)
}

function notif(message){
    sub.forEach(cb=>cb(message))
}

subs((mesg)=>console.log("Rishi Pal ",mesg))
subs((mesg)=>console.log("Raj Singh ",mesg))

notif("Like it")