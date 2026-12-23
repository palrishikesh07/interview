//How do you improve API performance?

// API performance means reducing response time, improving throughput, and efficiently using server resources.

// As a Senior Node.js Developer, I would focus on the following areas.
// 1. Database optimization
// - Create proper indexes on frequently queried columns.
// - Avoid unnecessary database queries.
// - Use pagination for large datasets.
// - Avoid fetching unnecessary fields.
// - Optimize MongoDB aggregation and SQL queries.


//2. Implement caching
// Cache frequently requested data using Redis.

// For example, if users frequently request account details, instead of querying the database every time, we can retrieve cached data.

// 3. Use pagination


// 4. Use asynchronous and non-blocking operations


// Node.js is single-threaded for JavaScript execution.

// Avoid CPU-intensive synchronous operations because they block the event loop.
// - Async database operations.
// - Streams for large files.
// - Worker threads for CPU-intensive tasks.
// - Background jobs for long-running operations.


// 5. Optimize API and network communication
// - Enable Gzip or Brotli compression where appropriate.
// - Use HTTP keep-alive.
// - Avoid unnecessary API calls.
// - Reduce response payload size.
// - Use connection pooling.
// - Apply rate limiting to protect APIs.



// 6. Use load balancing and horizontal scaling
// When traffic increases, we can run multiple Node.js instances behind a load balancer.

// 7. Monitor API performance
// Use monitoring tools to identify bottlenecks.

// Examples:
// - AWS CloudWatch
// - Dynatrace
// - Splunk
// - New Relic
// - Prometheus and Grafana
// Monitor:
// - API response time.
// - CPU and memory usage.
// - Database query time.
// - Error rate.
// - Throughput (requests per second).





// 30. How do you handle high traffic in Node.js?


// Handling high traffic means ensuring that an application can serve a large number of concurrent users without slowing down or crashing.

// As a Senior Node.js Developer, I focus on scalability, caching, load balancing, database optimization, and monitoring.


// Distribute incoming requests across multiple Node.js instances instead of sending all requests to one server.

// 2. Horizontal scaling
// Instead of increasing the capacity of one server, add more server instances.

// For example:
// - Run multiple Node.js instances.
// - Deploy them using Docker and Kubernetes or AWS ECS.
// - Configure auto-scaling based on CPU, memory, or request load.



// 3. Implement Redis caching
// Frequently accessed data can be stored in Redis.

// Instead of querying the database for every request, retrieve data from cache.


// 4. Database optimization
// - Create indexes on frequently queried fields.
// - Use pagination.
// - Avoid unnecessary database queries.
// - Use connection pooling.
// - Optimize expensive aggregation queries.
// - Use read replicas when read traffic is high.


// 5. Use message queues
// For time-consuming operations, avoid making users wait for the entire process.

// Use message queues such as:
// - AWS SQS
// - Kafka



// 6. Rate limiting
// Protect APIs from excessive requests and abuse.

// For example, use Express rate limiting or Redis-based distributed rate limiting.


// 7. Monitoring and auto-scaling
// Use monitoring tools to identify bottlenecks and scale the application.

// Examples:
// - AWS CloudWatch
// - Dynatrace
// - Splunk
// - Prometheus and Grafana
// Monitor response time, CPU, memory, request rate, error rate, and database performance.




// 32. How do you prevent memory leaks in Node.js?
// A memory leak happens when an application keeps references to objects that are no longer needed, preventing the garbage collector from freeing that memory.

// Over time, memory usage increases and can eventually cause the application to crash with an out-of-memory error.



// 1. Common causes of memory leaks
// 1. Global variables
// Avoid unnecessarily creating global variables because they can remain in memory throughout the application's lifetime.
// Avoid
global.users = [];

function addUser(user) {
    global.users.push(user);
}


// 2. Unremoved Event Listeners
// If we continuously add event listeners without removing them, they can retain references to objects.
const EventEmitter = require("events");

const emitter = new EventEmitter();

function handleEvent() {
    console.log("Event triggered");
}

emitter.on("data", handleEvent);

// Remove when no longer needed
emitter.off("data", handleEvent);


// 3. Uncontrolled timers
// Timers can keep callbacks and referenced objects alive.
const timer = setInterval(() => {
    console.log("Running...");
}, 1000);

// Clear when no longer needed
clearInterval(timer);


// 4. Unbounded cache
// Storing unlimited data in a Map or array can consume memory.
// // Avoid unlimited cache
const cache = new Map();

// Better: use a cache with a maximum size or TTL


// Use Redis or an LRU cache when appropriate.
// 5. Closures retaining unnecessary references
// Closures can keep variables alive even when they are no longer required.

// Avoid retaining large objects unnecessarily in long-lived closures.
// 2. How do you identify memory leaks?
// Node.js provides several tools:
// Tool	Purpose
// Chrome DevTools	Inspect heap memory
// Heap snapshots	Identify retained objects
// process.memoryUsage()	Check memory consumption
// Node.js Inspector	Debug memory issues
// Clinic.js	Profile Node.js applications
// Dynatrace	Monitor production memory usage