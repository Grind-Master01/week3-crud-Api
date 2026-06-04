require('dotenv').config();

const express = require('express');
const app = express();
app.use(express.json()); // Parse JSON bodies

// const path = require('path');
const PORT = process.env.PORT || 5000;


let todos = [
  { id: 1, task: 'Build CRUD API', completed: true },
];

// GET All – Read
app.get('/todos/id', (req, res) => {
  res.status(200).json(todos); // Send array as JSON
});

app.post('/todos', (req, res) => {
  try {
    const { task, completed = false } = req.body;

    if (!task) {
      return res.status(400).json({ error: "Task is required" });
    }
    const newTodo = { id: todos.length + 1, task, completed };
    todos.push(newTodo);

    res.status(201).json(newTodo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error!" });
  }
});


// PATCH Update – Partial
app.patch('/todos/:id', (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id)); // Array.find()
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  Object.assign(todo, req.body); // Merge: e.g., {completed: true}
  res.status(200).json(todo);
});

// DELETE Remove
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter((t) => t.id !== id); // Array.filter() – non-destructive
  if (todos.length === initialLength)
    return res.status(404).json({ error: 'Not found' });
  res.status(204).send(); // Silent success
});

app.get('/todos/completed', (req, res) => {
  const completed = todos.filter((t) => t.completed);
  res.json(completed); // Custom Read!
});
//error handling middleware
app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Server error!' });
});

app.listen(PORT, () => {
    console.log(`API Live on http://localhost ${PORT}`);
  });
