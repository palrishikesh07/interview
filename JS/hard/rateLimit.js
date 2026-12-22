class RateLimiter {

    constructor(limit, windowMs) {
        this.limit = limit;
        this.windowMs = windowMs;
        this.request = [];
    }

    allowRequest() {
        const now = Date.now();
        //Remove expired request
        this.request = this.request.filter(time => now - time < this.windowMs);
        // Reject the request if exceed
        if (this.request.length >= this.limit) {
            return false;
        }
        this.request.push(now);
        return true;
    }
}

// const limiter = new RateLimiter(4,5000);

// console.log(limiter.allowRequest()); 
// console.log(limiter.allowRequest()); 
// console.log(limiter.allowRequest()); 
// console.log(limiter.allowRequest()); 
// console.log(limiter.allowRequest()); 
// setTimeout(() => {
//     console.log(limiter.allowRequest()); 
//     console.log(limiter.allowRequest()); 
// }, 5000);

// console.log(limiter.allowRequest()); 




class UserRateLimiter {
    constructor(limit, windowMs) {
        this.limit = limit;
        this.windowMs = windowMs;
        this.users = new Map();
    }


    allow(userId) {

        const now = Date.now();

        if (!this.users.has(userId)) {
            this.users.set(userId, []);
        }

        const timestamps = this.users.get(userId);

        while (timestamps.length && now - timestamps[0] > this.windowMs) {
            timestamps.shift();
        }

        if (timestamps.length >= this.limit) {
            return false;
        }

        timestamps.push(now);

        console.log(JSON.stringify(timestamps))
        return true;
    }
}

const userLimiter = new UserRateLimiter(5, 600);

// console.log(userLimiter.allow("user1"));
// console.log(userLimiter.allow("user1"));
// console.log(userLimiter.allow("user1"));
// console.log(userLimiter.allow("user1"));
// console.log(userLimiter.allow("user1"));
// console.log(userLimiter.allow("user1"));


// Simple rate limit

const request = new Map();

function rateLimiter(req, res, next) {
    const ip = req.ip;
    const now = Date.now();

    let data = request.get(ip);

    if (!data || data.start > 60000) {
        data = {
            start: now,
            count: 0
        }
    }

    data.count++;

    request.set(ip, data);

    if (data.count > 100) {
        return res.status(429).json({
            message: "Too many requests"
        })
    }

    next();
}






// . What is Rate Limiting?
// Rate limiting is a technique used to restrict the number of requests a client can make to a server within a specific time period.

// This protects the application from:
// - Brute-force attacks.
// - API abuse.
// - Excessive traffic.
// - Server overload.
// - Unnecessary resource consumption.


// Types of Rate Limiting Algorithms
// There are five important algorithms you should know.


// 1. Fixed Window Counter
// Allows a fixed number of requests within a fixed time window.

// 2. Sliding Window Log
// Tracks request timestamps and removes expired requests.


// 3. Sliding Window Counter
// Combines the previous and current window counters to estimate requests in a rolling window.


// 4. Token Bucket
// Requests consume tokens. Tokens are refilled over time.


// 5. Leaky Bucket
// Processes requests at a controlled, generally steady rate.



// . Fixed Window Counter – Simple JavaScript Code
// Scenario: Allow only 5 requests per minute from each user.


const requests = new Map();

function rateLimiterFWindow(userId) {

    const limit = 5;
    const windowTime = 6 * 1000

    const currentTime = Date.now()

    if (!requests.has(userId)) {
        requests.set(userId, { count: 1, startTime: currentTime });
        return true;
    }

    const user = requests.get(userId);
    // Reset after one minute
    if(currentTime - user.startTime >= windowTime){
        user.count=1;
        user.startTime  = currentTime;
        return true;
    }
    
    if (user.count >= limit) {
        return false;
    }


    user.count++;
    return true;


}


function delay(ms) {
    // return new Promise(resolve => setTimeout(resolve, ms));
    return new Promise(resolve=>setTimeout(resolve,ms));
}

console.log(rateLimiterFWindow("user1"))
console.log(rateLimiterFWindow("user1"))
console.log(rateLimiterFWindow("user1"))
console.log(rateLimiterFWindow("user1"))
console.log(rateLimiterFWindow("user1"))
 await delay(6000);
console.log(rateLimiterFWindow("user1"))
console.log(rateLimiterFWindow("user1"))
console.log(rateLimiterFWindow("user1"))
console.log(rateLimiterFWindow("user1"))



// Problem with Fixed Window:

// Imagine the limit is 5 requests per minute.

// A user sends:
// - 5 requests just before the minute ends.
// - Another 5 requests just after the new minute starts.
// The user can make 10 requests in a very short period.


const requestLogs = new Map()

function slidingWindowLimiters(userId){
    const limit = 5;
    const windowMS = 60 * 1000
    const now = Date.now()

    let timestamps = requestLogs.get(userId) || []

    // Remove expired requests
    timestamps = timestamps.filter(time => now - time < windowMS);

    if(timestamps.length >= limit){
        requestLogs.set(userId,timestamps);
        return false
    }

    timestamps.push(now);

    requestLogs.set(userId,timestamps);

    return true;

}


console.log(slidingWindowLimiters("user1"))
console.log(slidingWindowLimiters("user1"))
console.log(slidingWindowLimiters("user1"))
console.log(slidingWindowLimiters("user1"))
console.log(slidingWindowLimiters("user1"))
 await delay(6000);
console.log(slidingWindowLimiters("user1"))
console.log(slidingWindowLimiters("user1"))
console.log(slidingWindowLimiters("user1"))
console.log(slidingWindowLimiters("user1"))