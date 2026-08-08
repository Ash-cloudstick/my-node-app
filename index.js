const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory data store (resets on restart)
let todos = [
  { id: 1, text: 'Learn Node.js', done: false },
  { id: 2, text: 'Build an app', done: false },
];

// Home route
app.get('/', (req, res) => {
  res.send(`
    <h1>Simple Node.js App</h1>
    <p>Server is running fine.</p>
    <ul>
      <li>GET /api/todos - list todos</li>
      <li>POST /api/todos - add a todo (JSON body: { "text": "..." })</li>
      <li>PUT /api/todos/:id - toggle done</li>
      <li>DELETE /api/todos/:id - remove a todo</li>
    </ul>
  `);
});

// Get all todos
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// Add a todo
app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'text is required' });

  const newTodo = { id: Date.now(), text, done: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// Toggle a todo's done state
app.put('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ error: 'not found' });

  todo.done = !todo.done;
  res.json(todo);
});

// Delete a todo
app.delete('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const before = todos.length;
  todos = todos.filter((t) => t.id !== id);
  if (todos.length === before) return res.status(404).json({ error: 'not found' });

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
