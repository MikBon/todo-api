const express = require('express');
const app = express();

app.use(express.json());

// Пам'ять для задач
const tasks = [];
let currentId = 1;

// GET /tasks - список задач
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// POST /tasks - створити задачу
app.post('/tasks', (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }

    const newTask = {
        id: currentId++,
        title
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// GET /tasks/:id - отримати задачу
app.get('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
});

// PATCH /tasks/:id - оновити задачу
app.patch('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title } = req.body;

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    if (title) {
        task.title = title;
    }

    res.json(task);
});

// DELETE /tasks/:id - видалити задачу
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Task not found' });
    }

    const deletedTask = tasks.splice(index, 1);
    res.json(deletedTask);
});

// Запуск сервера
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});