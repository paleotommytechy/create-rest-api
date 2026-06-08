const express = require('express');
const router = express.Router();

// In-memory data store (resets when the server restarts)
let tasks = [
    { id: 1, title: "Learn Express.js", completed: false },
    { id: 2, title: "Build an API", completed: false }
];

// 1. GET all items
router.get('/', (req, res) => {
    res.status(200).json(tasks);
});

// 2. GET a single item by id
router.get('/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({ message: `Task with ID ${taskId} not found.` });
    }

    res.status(200).json(task);
});

// 3. POST a new item
router.post('/', (req, res) => {
    // Read data sent by the client from req.body
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ message: "Title is required." });
    }

    const newTask = {
        id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1, // Simple ID auto-increment
        title: title,
        completed: false
    };

    tasks.push(newTask);
    res.status(201).json(newTask); // 201 means "Created"
});

// 4. PUT (Update) an item by id
router.put('/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({ message: `Task with ID ${taskId} not found.` });
    }

    // Update fields if they were provided in the request body
    if (req.body.title !== undefined) task.title = req.body.title;
    if (req.body.completed !== undefined) task.completed = req.body.completed;

    res.status(200).json(task);
});

// 5. DELETE an item by id
router.delete('/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({ message: `Task with ID ${taskId} not found.` });
    }

    // Remove the item from the array
    const deletedTask = tasks.splice(taskIndex, 1);

    res.status(200).json({ message: "Task deleted successfully", task: deletedTask[0] });
});

// Export the router so server.js can import it
module.exports = router;