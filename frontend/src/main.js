import './style.css';

const form = document.querySelector('#task-form');
const fields = form.querySelector('fieldset');
const title = document.querySelector('#title');
const status = document.querySelector('#status');
const taskList = document.querySelector('#tasks');

async function request(path = '', options = {}) {
  const response = await fetch('/api/tasks' + path, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Terjadi kesalahan.');
  }

  return data;
}

function renderTask(task) {
  const item = document.createElement('li');
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  const text = document.createElement('span');

  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  text.textContent = task.title;
  label.append(checkbox, text);
  item.append(label);
  taskList.append(item);

  checkbox.addEventListener('change', async () => {
    checkbox.disabled = true;

    try {
      const savedTask = await request('/' + task.id, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: checkbox.checked }),
      });
      task.completed = savedTask.completed;
      status.textContent = task.completed ? 'Tugas selesai.' : 'Tugas dibuka kembali.';
    } catch {
      checkbox.checked = task.completed;
      status.textContent = 'Status tugas gagal disimpan.';
    } finally {
      checkbox.disabled = false;
    }
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  fields.disabled = true;

  try {
    const task = await request('', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: title.value }),
    });
    renderTask(task);
    form.reset();
    status.textContent = 'Tugas ditambahkan.';
  } catch {
    status.textContent = 'Tugas gagal ditambahkan. Masukkan judul yang valid dan coba lagi.';
  } finally {
    fields.disabled = false;
    title.focus();
  }
});

async function loadTasks() {
  try {
    const tasks = await request();
    tasks.forEach(renderTask);
    status.textContent = tasks.length ? '' : 'Belum ada tugas.';
    fields.disabled = false;
  } catch {
    status.textContent = 'Daftar tugas gagal dimuat. Muat ulang halaman untuk mencoba lagi.';
  }
}

loadTasks();
