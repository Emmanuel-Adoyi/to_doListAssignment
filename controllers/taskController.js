const Task = require('../models/task');
// Create a new task
exports.createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
        res.status(201).json({success: true, data: task});
    } catch (error) {
        res.status(400).json({success: false, error: error.message});
    }
  };


// Get all tasks
exports.getTasks = async (req, res) => {
    try {
    const tasks = await Task.find().populate('userId', 'name email');
    res.status(200).json({success: true, count: tasks.length, data: tasks});
    } catch (error) {
        res.status(500).json({success: false, error: error.message});
    }
};

// Get single task
exports.getTask = async (req, res) => {
    try {
    const task = await Task.findById(req.params.id).populate('userId', 'name email');
    if (!task) {
        return res.status(404).json({success: false, error: 'Task not found'});
    }
    res.status(200).json({success: true, data: task});
    } catch (error) {
        res.status(500).json({success: false, error: error.message});
    }
};

// Update task
exports.updateTask = async (req, res) => {
    try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    if (!task) {
        return res.status(404).json({success: false, error: 'Task not found'});
    }
    res.status(200).json({success: true, data: task});
    } catch (error) {
        res.status(400).json({success: false, error: error.message});
    }
};


// Delete task
exports.deleteTask = async (req, res) => {
    try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
        return res.status(404).json({success: false, error: 'Task not found'});
    }
    res.status(200).json({success: true, data: {}});
    } catch (error) {
        res.status(500).json({success: false, error: error.message});
    }
};


//Get tasks by user

exports.getTasksByUser = async (req, res) => {
    try {
    const tasks = await Task.find({ userId: req.params.userId });
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
    } catch (error) {
    res.status(500).json({ success: false, error: error.message });
    }
};

