const express = require('express');
const app = express();
const port = 3000;

// Import the tasks router
const tasksRouter = require('./routes/tasks');

// Middleware: Built-in JSON body parser so the server can read req.body
app.use(express.json());

// Connect the route file to the base path '/api/tasks'
app.use('/api/tasks', tasksRouter);

// Start the server
app.listen(port, () => {
    console.log(`🚀 Server is running and listening on http://localhost:${port}`);
});