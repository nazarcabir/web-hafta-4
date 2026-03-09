const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Task title is required'],
        trim: true,
        minlength: [1, 'Title cannot be empty']
    },
    status: {
        type: String,
        enum: ['todo', 'in-progress', 'done'],
        default: 'todo'
    },
    userId: {
        type: String,
        required: true,
        default: 'nazar cabir cabir' // As requested by user
    },
    priority: {
        type: String,
        enum: ['Düşük', 'Orta', 'Yüksek', 'Acil'],
        default: 'Orta'
    },
    category: {
        type: String,
        default: 'Genel'
    },
    deadline: {
        type: Date
    },
    subtasks: [{
        title: String,
        completed: Boolean
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);
