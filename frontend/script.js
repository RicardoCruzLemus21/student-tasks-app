const API_URL = 'http://localhost:3000'; // Cambia a tu URL de Render después del despliegue, ej. 'https://tu-backend.onrender.com'

// Verificar si hay usuario logueado
const userId = localStorage.getItem('userId');
if (userId) {
  showTasksSection();
  loadTasks();
}

// Registro
document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('reg-name').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const response = await fetch(`${API_URL}/users/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  const data = await response.json();
  if (data.success) {
    alert('Registro exitoso. Ahora inicia sesión.');
  } else {
    alert('Email ya existe.');
  }
});

// Login
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const response = await fetch(`${API_URL}/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  if (data.success) {
    localStorage.setItem('userId', data.userId);
    showTasksSection();
    loadTasks();
  } else {
    alert('Credenciales inválidas.');
  }
});

// Crear tarea
document.getElementById('create-task-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('task-title').value;
  const description = document.getElementById('task-description').value;
  const userId = localStorage.getItem('userId');
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, title, description })
  });
  if (response.ok) {
    loadTasks();
    document.getElementById('task-title').value = '';
    document.getElementById('task-description').value = '';
  }
});

// Cargar tareas
async function loadTasks() {
  const userId = localStorage.getItem('userId');
  const response = await fetch(`${API_URL}/tasks/${userId}`);
  const tasks = await response.json();
  const list = document.getElementById('tasks-list');
  list.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div>
        <h3>${task.title}</h3>
        <p>${task.description || ''}</p>
        <span class="status-${task.status}">${task.status}</span>
      </div>
      <button onclick="updateStatus(${task.id})">Avanzar Estado</button>
    `;
    list.appendChild(li);
  });
}

// Actualizar estado
async function updateStatus(taskId) {
  const response = await fetch(`${API_URL}/tasks/${taskId}/status`, { method: 'PUT' });
  if (response.ok) {
    loadTasks();
  }
}

// Mostrar sección de tareas
function showTasksSection() {
  document.getElementById('auth-section').style.display = 'none';
  document.getElementById('tasks-section').style.display = 'block';
}