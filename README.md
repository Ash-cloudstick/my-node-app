# Simple Node.js App

A small Express server with a basic Todo REST API.

## Setup
```bash
npm install
```

## Run
```bash
node index.js
```
Then open http://localhost:3000

## Endpoints
- `GET /api/todos` - list all todos
- `POST /api/todos` - add a todo, body: `{ "text": "..." }`
- `PUT /api/todos/:id` - toggle a todo's done state
- `DELETE /api/todos/:id` - delete a todo

Data is stored in memory, so it resets when the server restarts.
