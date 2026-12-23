
//How do you handle exceptions in Express?

// In Express.js, we handle exceptions using try-catch blocks and centralized error-handling middleware.

// Instead of writing error-handling logic separately in every API, we can pass errors to a common middleware using next(error).

//Basic try-catch example


app.get("/users", async (req, res, next) => {
    try {
        const users = await User.find();

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error) {
        next(error);
    }
});



//Centralized error-handling middleware

app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});


// Important: Error-handling middleware must have four parameters:
// Register it after your routes and other middleware.


//. Complete example with custom error
app.get("/users/:id", async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            const error = new Error("User not found");
            error.statusCode = 404;
            throw error;
        }

        res.json(user);

    } catch (error) {
        next(error);
    }
});

// Centralized error handler
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message
    });
});