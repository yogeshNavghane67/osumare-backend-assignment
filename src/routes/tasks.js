const express = require('express');
const router = express.Router();

const tasksStore = require('../data/tasksStore');
const tasks = tasksStore.tasks;
const getNextId = tasksStore.getNextId;

const validateTaskPayload = require('../middleware/validateTask');
const requireApiKey = require('../middleware/auth');

// get all tasks with filter, sort and pagination
router.get('/', function (req, res) {
  let result = [];
  for (let i = 0; i < tasks.length; i++) {
    result.push(tasks[i]);
  }

  const status = req.query.status;
  const search = req.query.search;
  const sortBy = req.query.sortBy;
  const order = req.query.order;

  // filter status
  if (status) {
    let temp = [];
    for (let i = 0; i < result.length; i++) {
      if (result[i].status.toLowerCase() === status.toLowerCase()) {
        temp.push(result[i]);
      }
    }
    result = temp;
  }

  // search in title or description
  if (search) {
    let temp = [];
    const keyword = search.toLowerCase();
    for (let i = 0; i < result.length; i++) {
      const titleMatch = result[i].title.toLowerCase().includes(keyword);
      const descMatch = result[i].description.toLowerCase().includes(keyword);
      if (titleMatch || descMatch) {
        temp.push(result[i]);
      }
    }
    result = temp;
  }

  // sorting
  if (sortBy) {
    result.sort(function (a, b) {
      if (a[sortBy] < b[sortBy]) {
        return order === 'desc' ? 1 : -1;
      }
      if (a[sortBy] > b[sortBy]) {
        return order === 'desc' ? -1 : 1;
      }
      return 0;
    });
  }

  // pagination
  let page = parseInt(req.query.page, 10);
  if (!page || page < 1) {
    page = 1;
  }

  let limit = parseInt(req.query.limit, 10);
  if (!limit || limit < 1) {
    limit = 10;
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedTasks = result.slice(startIndex, endIndex);

  res.status(200).json({
    totalItems: result.length,
    currentPage: page,
    totalPages: Math.ceil(result.length / limit),
    data: paginatedTasks
  });
});

// get single task by id
router.get('/:id', function (req, res) {
  const id = Number(req.params.id);
  let foundTask = null;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      foundTask = tasks[i];
      break;
    }
  }

  if (!foundTask) {
    return res.status(404).json({
      error: 'Task with ID ' + req.params.id + ' not found.'
    });
  }

  res.status(200).json(foundTask);
});

// create new task
router.post('/', requireApiKey, validateTaskPayload, function (req, res) {
  const newTask = {
    id: getNextId(),
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    status: req.body.status || 'pending',
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// update task
router.put('/:id', requireApiKey, validateTaskPayload, function (req, res) {
  const id = Number(req.params.id);
  let taskToUpdate = null;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      taskToUpdate = tasks[i];
      break;
    }
  }

  if (!taskToUpdate) {
    return res.status(404).json({
      error: 'Task with ID ' + req.params.id + ' not found.'
    });
  }

  taskToUpdate.title = req.body.title.trim();
  taskToUpdate.description = req.body.description.trim();
  if (req.body.status) {
    taskToUpdate.status = req.body.status;
  }
  taskToUpdate.updatedAt = new Date().toISOString();

  res.status(200).json(taskToUpdate);
});

// delete task
router.delete('/:id', requireApiKey, function (req, res) {
  const id = Number(req.params.id);
  let index = -1;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      index = i;
      break;
    }
  }

  if (index === -1) {
    return res.status(404).json({
      error: 'Task with ID ' + req.params.id + ' not found.'
    });
  }

  const deletedTask = tasks[index];
  tasks.splice(index, 1);

  res.status(200).json({
    message: 'Task deleted successfully.',
    task: deletedTask
  });
});

module.exports = router;