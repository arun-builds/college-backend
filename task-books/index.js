const express = require('express');

const app = express();
app.use(express.json());

const books = [];

app.post('/books', (req, res) => {
  books.push({ title: req.body.title, author: req.body.author });
  res.json(books);
});

app.get('/books', (req, res) => {
  res.json(books);
});

app.put('/books/:index', (req, res) => {
  books[req.params.index] = { title: req.body.title, author: req.body.author };
  res.json(books);
});

app.patch('/books/:index', (req, res) => {
  books[req.params.index].title = req.body.title;
  res.json(books);
});

app.delete('/books/:index', (req, res) => {
  books.splice(req.params.index, 1);
  res.json(books);
});

app.listen(3000, () => console.log('Books API running on 3000'));

