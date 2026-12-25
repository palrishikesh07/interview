//Implement debounce


function debounce(fn,delay=500){
    let timer;
    return function(...args){
        clearTimeout(timer);
        timer = setTimeout(() => {
            // return fn.apply(this,args);
            return fn(...args)
        }, delay);
    }
}


function searchAPI(value){
    console.log(value)
}

const searchAPIDebounce=debounce(searchAPI,100)


// searchAPI("H")
// searchAPI("He")
// searchAPI("Hel")
// searchAPI("Hell")
// searchAPI("Hello")
// searchAPI("Hello W")
// searchAPI("Hello World")

searchAPIDebounce("H")
searchAPIDebounce("He")
searchAPIDebounce("Hel")
searchAPIDebounce("Hell")
searchAPIDebounce("Hello")
searchAPIDebounce("Hello W")
searchAPIDebounce("Hello World")