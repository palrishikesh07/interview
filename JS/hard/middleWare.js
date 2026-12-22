// Q1. What is async middleware?
// Easy interview answer:

// Async middleware is a middleware function that performs asynchronous operations such as database queries, API calls, or file operations using async/await.

// The problem is that if an async function throws an error or returns a rejected promise, we need to pass that error to Express's error-handling middleware.
// Q2. How do you create an async middleware wrapper?
// Answer:

// We create a reusable wrapper that catches rejected promises and passes the error to next().


const express = require("express");

const app = express();

// Async wrapper
const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next))
            .catch(next);
    };
};

// API route
app.get("/users", asyncHandler(async (req, res) => {

    const users = await User.find();

    res.json({
        success: true,
        data: users
    });

}));
