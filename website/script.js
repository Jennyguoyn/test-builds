const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskDesc = document.getElementById('task-desc');
const taskError = document.getElementById('task-error');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const filterButtons = document.querySelectorAll('.filter-button');
const themeToggle = document.getElementById('theme-toggle');

const STORAGE_KEY = 'taskManagerTasks';
const THEME_KEY = 'taskManagerTheme';
let tasks = [];
let currentFilter = 'all';
let currentTheme = 'light';

const saveTasks = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

const loadTasks = () => {
  const storedTasks = localStorage.getItem(STORAGE_KEY);
  tasks = storedTasks ? JSON.parse(storedTasks) : [];
};

const createTaskItem = (task) => {
  const item = document.createElement('li');
  item.className = 'task-item';
  item.dataset.id = task.id;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.setAttribute('aria-label', `Mark task \"${task.title}\" as completed`);
  checkbox.addEventListener('change', () => toggleCompleted(task.id));

  const details = document.createElement('div');
  details.className = 'task-details';

  const title = document.createElement('p');
  title.className = `task-title${task.completed ? ' completed' : ''}`;
  title.textContent = task.title;

  const meta = document.createElement('p');
  meta.className = 'task-meta';
  meta.textContent = task.description || 'No extra details';

  details.append(title, meta);

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'icon-button';
  deleteButton.innerHTML = 'Delete';
  deleteButton.setAttribute('aria-label', `Delete task \"${task.title}\"`);
  deleteButton.addEventListener('click', () => deleteTask(task.id));

  actions.append(deleteButton);
  item.append(checkbox, details, actions);
  return item;
};

const renderTasks = () => {
  taskList.innerHTML = '';
  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === 'completed') return task.completed;
    if (currentFilter === 'pending') return !task.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    emptyState.hidden = false;
    emptyState.textContent = tasks.length === 0
      ? 'No tasks yet. Add a task to get started.'
      : currentFilter === 'completed'
        ? 'No completed tasks yet.'
        : currentFilter === 'pending'
          ? 'No pending tasks right now.'
          : 'No tasks match the current filter.';
    return;
  }

  emptyState.hidden = true;
  filteredTasks.forEach((task) => taskList.appendChild(createTaskItem(task)));
};

const addTask = (title, description) => {
  tasks.unshift({
    id: Date.now().toString(),
    title,
    description,
    completed: false,
  });

  saveTasks();
  renderTasks();
};

const updateFilterButtons = () => {
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
};

const updateThemeToggle = () => {
  if (!themeToggle) return;
  const isDark = currentTheme === 'dark';
  themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
  themeToggle.setAttribute('aria-pressed', String(isDark));
};

const applyTheme = (theme) => {
  currentTheme = theme;
  document.documentElement.classList.toggle('dark', theme === 'dark');
  updateThemeToggle();
  localStorage.setItem(THEME_KEY, theme);
};

const toggleTheme = () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
};

const setFilter = (filter) => {
  currentFilter = filter;
  updateFilterButtons();
  renderTasks();
};

const deleteTask = (taskId) => {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasks();
  renderTasks();
};

const toggleCompleted = (taskId) => {
  tasks = tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
};

const handleSubmit = (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  const description = taskDesc.value.trim();

  taskInput.value = title;
  taskDesc.value = description;
  taskError.textContent = '';
  taskInput.classList.remove('input-invalid');

  if (!title) {
    taskError.textContent = 'Please enter a task title.';
    taskInput.classList.add('input-invalid');
    taskInput.focus();
    return;
  }

  addTask(title, description);
  taskForm.reset();
  taskInput.focus();
};

const clearValidation = () => {
  taskError.textContent = '';
  taskInput.classList.remove('input-invalid');
};

window.addEventListener('DOMContentLoaded', () => {
  loadTasks();
  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
  updateFilterButtons();
  renderTasks();
  taskForm.addEventListener('submit', handleSubmit);
  taskForm.addEventListener('reset', clearValidation);
  taskInput.addEventListener('input', clearValidation);
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => setFilter(button.dataset.filter));
  });
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
});
