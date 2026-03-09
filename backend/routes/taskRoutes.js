const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /api/tasks - Only for specific user
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find({ userId: 'nazar cabir cabir' });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/tasks
router.post('/', async (req, res) => {
    const task = new Task({
        title: req.body.title,
        status: req.body.status,
        priority: req.body.priority,
        category: req.body.category,
        deadline: req.body.deadline,
        subtasks: req.body.subtasks,
        userId: 'nazar cabir cabir' // Hardcoded as per user request context
    });

    try {
        const newTask = await task.save();
        res.status(201).json(newTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PATCH /api/tasks/:id
router.patch('/:id', async (req, res) => {
    try {
        const task = await Task.findOne({ _id: req.params.id, userId: 'nazar cabir cabir' });
        if (!task) return res.status(404).json({ message: 'Task not found' });

        if (req.body.title != null) task.title = req.body.title;
        if (req.body.status != null) task.status = req.body.status;
        if (req.body.priority != null) task.priority = req.body.priority;
        if (req.body.category != null) task.category = req.body.category;
        if (req.body.deadline != null) task.deadline = req.body.deadline;
        if (req.body.subtasks != null) task.subtasks = req.body.subtasks;

        const updatedTask = await task.save();
        res.json(updatedTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({ _id: req.params.id, userId: 'nazar cabir cabir' });
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.json({ message: 'Task deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
