const express = require('express');

const router = express.Router();

const{
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask,
    getTasksByUser
} = require('../controllers/taskController');


router.post('/', createTask);
router.get('/', getTasks);
router.get('/:id', getTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.get('/user/:userId', getTasksByUser);


module.exports = router;