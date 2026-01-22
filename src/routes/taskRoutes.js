const express = require('express');
const taskController = require('../controllers/taskController');

const router = express.Router();

// Get all tasks
router.get('/tasks', taskController.getAllTasks);

// Get a single task by ID
router.get('/tasks/:id', taskController.getTaskById);

// Create a new task
router.post('/tasks', taskController.createTask);

// Update a task
router.put('/tasks/:id', taskController.updateTask);

// Delete a task
router.delete('/tasks/:id', taskController.deleteTask);

module.exports = router;
