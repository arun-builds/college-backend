const express = require('express');

const app = express();
app.use(express.json());

const students = [];

app.post('/students', (req, res) => {
  students.push({ name: req.body.name, course: req.body.course });
  res.json(students);
});

app.get('/students', (req, res) => {
  res.json(students);
});

app.put('/students/:index', (req, res) => {
  students[req.params.index] = { name: req.body.name, course: req.body.course };
  res.json(students);
});

app.patch('/students/:index', (req, res) => {
  students[req.params.index].name = req.body.name;
  res.json(students);
});

app.delete('/students/:index', (req, res) => {
  students.splice(req.params.index, 1);
  res.json(students);
});

app.listen(3000, () => console.log('Student API running on 3000'));

