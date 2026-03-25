// A todo contains a task description.
/*
Example:

{
  "task": "Study NodeJS"
}

Implement the following routes:

Method	Route	Description

POST	/todos	Add a new task
GET	/todos	Get all tasks
PUT	/todos/:index	Replace a task completely
PATCH	/todos/:index	Update only the task text
DELETE	/todos/:index	Delete a task


Example Request (POST)

{
  "task": "Practice Express"
}
*/

const express = require('express');

const app = express();
app.use(express.json());
const todos = [];

app.post('/todos', (req, res) => {
  todos.push(req.body.task);
  res.json(todos);
});

app.get('/todos', (req, res) => {
  res.json(todos);
});

app.put('/todos/:index', (req, res) => {
  todos[req.params.index] = req.body.task;
  res.json(todos);
});

app.patch('/todos/:index', (req, res) => {
  todos[req.params.index] = req.body.task;
  res.json(todos);
});

app.delete('/todos/:index', (req, res) => {
  todos.splice(req.params.index, 1);
  res.json(todos);
});

const port = process.env.PORT ?? 3000;
app.listen(port, () => {
  console.log(`Todo API listening on port ${port}`);
});