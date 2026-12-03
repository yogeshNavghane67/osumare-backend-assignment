const express = require('express');
const taskRoutes = require('./routes/tasks');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

app.get('/', function (req, res) {
  res.json({
    status: 'ok',
    message: 'Task Management API is running'
  });
});

app.use('/tasks', taskRoutes);

// if route is not found
app.use(function (req, res) {
  res.status(404).json({
    error: 'Route ' + req.originalUrl + ' does not exist.'
  });
});

app.use(errorHandler);

module.exports = app;