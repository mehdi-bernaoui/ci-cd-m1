const express = require('express');

function createApp() {
  const app = express();
  app.use(express.json());
  const tasks = [];
  let nextId = 1;

  app.get('/health', (req, res) => res.json({ status: 'ok' }));
  app.get('/tasks', (req, res) => res.json(tasks));
  app.post('/tasks', (req, res) => {
    const title = req.body?.title;
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const task = { id: nextId++, title: title.trim(), completed: false };
    tasks.push(task);
    res.status(201).json(task);
  });
  return app;
}
module.exports = createApp;
