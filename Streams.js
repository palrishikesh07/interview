// Streams in Node.js allow us to read or write data in small chunks instead of loading the entire data into memory at once.

// For example, imagine downloading a 1 GB file.
// - Without streams: Load the entire 1 GB file into memory.
// - With streams: Read and process the file in smaller chunks.
// This makes streams memory-efficient and useful for handling large amounts of data.



// This makes streams memory-efficient and useful for handling large amounts of data.
// 1. Types of streams in Node.js
// There are four main types:
// 1. Readable Stream

// Used to read data in chunks.

// Example: Reading a file using fs.createReadStream().


// 2. Writable Stream

// Used to write data in chunks.

// Example: Writing a file using fs.createWriteStream().


// 3. Duplex Stream

// Used for both reading and writing data.

// Example: TCP socket.


// 4. Transform Stream

// Used to read, modify, and write data.

// Example: File compression using zlib.



const fs = require("fs");

const readable = fs.createReadStream("input.txt", {
    encoding: "utf8",
    highWaterMark: 10
});

readable.on("data", (chunk) => {
    console.log("Received chunk:", chunk);
});

readable.on("end", () => {
    console.log("File reading completed");
});

readable.on("error", (err) => {
    console.log("Error:", err.message);
});


// Explanation:
// - createReadStream() creates a readable stream.
// - highWaterMark: 10 sets the buffering threshold to 10 bytes for this string-mode stream.
// - data event receives chunks.
// - end event fires when all data has been read.
// - error event handles errors.
// 3. How does pipe() work?
// pipe() connects a readable stream to a writable stream.

// For example, copying a large file:
const fs = require("fs");


const readable1 = fs.createReadStream("input.txt");
const writable = fs.createWriteStream("output.txt");

readable1.pipe(writable);