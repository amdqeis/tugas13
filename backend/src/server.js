import express from 'express';
import { randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const port = Number(process.env.PORT);
const tasksFile = process.env.TASKS_FILE;

if (!Number.isInteger(port) || port < 1 || port > 65535 || !tasksFile) {
  throw new Error('Isi PORT (1–65535) dan TASKS_FILE di environment.');
}

const file = resolve(tasksFile);

function loadTasks() {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

let tasks = loadTasks();

function saveTasks(updatedTasks) {
  mkdirSync(dirname(file), { recursive: true });
  const tempFile = file + '.tmp';
  writeFileSync(tempFile, JSON.stringify(updatedTasks, null, 2));
  renameSync(tempFile, file);
  tasks = updatedTasks;
}

const app = express();
app.use(express.json({ limit: '4kb' }));

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';

  if (title.length < 1 || title.length > 100) {
    return res.status(400).json({ error: 'Judul harus berisi 1–100 karakter.' });
  }

  const task = { id: randomUUID(), title, completed: false };
  saveTasks([...tasks, task]);
  res.status(201).json(task);
});

app.patch('/api/tasks/:id', (req, res) => {
  const completed = req.body?.completed;

  if (typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'Status selesai harus berupa boolean.' });
  }

  const index = tasks.findIndex((task) => task.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Tugas tidak ditemukan.' });
  }

  const updatedTasks = [...tasks];
  updatedTasks[index] = { ...tasks[index], completed };
  saveTasks(updatedTasks);
  res.json(updatedTasks[index]);
});

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Endpoint tidak ditemukan.' });
});

const frontendDist = fileURLToPath(new URL('../../frontend/dist/', import.meta.url));
app.use(express.static(frontendDist));

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Format JSON tidak valid.' });
  }

  if (error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Data terlalu besar.' });
  }

  console.error(error);
  res.status(500).json({ error: 'Server gagal memproses permintaan.' });
});

app.listen(port, () => {
  console.log('Daftar Tugas berjalan di http://localhost:' + port);
});
