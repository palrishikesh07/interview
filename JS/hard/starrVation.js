// 1. What is Starvation?
// Easy interview answer:

// Starvation happens when a task waits for a long time because other tasks continuously get priority and it never gets a chance to execute.

// In simple words, one task keeps waiting while other tasks keep executing.

// Real-world example:

// Imagine a restaurant where VIP customers always get priority. Normal customers keep waiting because new VIP customers continuously arrive.


function process(){
    console.log("PRocess")
}

function blockTask(){
    Promise.resolve().then(()=>{
        console.log("Micro task")
        blockTask();
    })
}

// blockTask();

setTimeout(() => {
    console.log("Timer executed");
}, 1000);




// We can prevent starvation by:
// 1. Avoiding long-running synchronous operations.
// 2. Breaking large tasks into smaller chunks.
// 3. Using setImmediate() to yield to the event loop in Node.js.
// 4. Using worker threads for CPU-intensive operations.
// 5. Ensuring fair task scheduling.



function processTasks(tasks) {
    let index = 0;

    function processChunk() {
        const end = Math.min(index + 100, tasks.length);

        while (index < end) {
            console.log(tasks[index]);
            index++;
        }

        if (index < tasks.length) {
            setImmediate(processChunk);
        }
    }

    processChunk();
}

processTasks(["1","2"])