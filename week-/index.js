const express = require('express');

const app = express();
const notes = [];
app.use((req, res, next) => {
    console.log('Request received');
    next();
});

app.get('/problem/:id', (req, res) => {
    const quer = req.query.name;
    res.send(req.params.id);
});

app.post('/notes', (req, res) => {
    const note = req.body;
    notes.push(note);
    res.status(201).json({ message: 'Note created' });
});

app.delete('/notes/:id', (req, res) => {
    const id = req.params.id;
    notes = notes.filter(note => note.id !== id);
    res.status(200).json({ message: 'Note deleted' });
});

app.put('/notes/:id', (req, res) => {
    const id = req.params.id;
    const note = req.body;
    notes = notes.map(note => note.id === id ? note : note);
    res.status(200).json({ message: 'Note updated' });
});

app.patch('/notes/:id', (req, res) => {
    const id = req.params.id;
    const note = req.body;
    notes = notes.map(note => note.id === id ? note : note);
    res.status(200).json({ message: 'Note updated' });
});

app.get('/notes', (req, res) => {
    res.status(200).json(notes);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});