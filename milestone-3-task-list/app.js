const list = document.getElementById('list');
const input = document.getElementById('text');
const message = document.getElementById('message');

let tasks = [];

try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
  if (Array.isArray(saved)) {
    tasks = saved.filter(item => typeof item === 'string');
  }
} catch {
  // If saved data is unavailable or invalid, start with an empty list.
}

function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

function render() {
  list.replaceChildren();

  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty-state';
    empty.textContent = 'No tasks yet. Add your first task above.';
    list.append(empty);
    return;
  }

  tasks.forEach((text, index) => {
    const row = document.createElement('li');
    row.className = 'task-item';

    const taskText = document.createElement('span');
    taskText.className = 'task-text';
    taskText.textContent = text;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'delete-button';
    button.textContent = 'Delete';
    button.setAttribute('aria-label', `Delete task: ${text}`);

    button.onclick = () => {
      tasks.splice(index, 1);
      save();
      render();
      showMessage('Task deleted.');
    };

    row.append(taskText, button);
    list.append(row);
  });
}

document.getElementById('form').onsubmit = event => {
  event.preventDefault();

  const text = input.value.trim();

  if (text === '') {
    showMessage('Please enter a task before adding it.', true);
    input.focus();
    return;
  }

  tasks.push(text);
  save();
  render();
  input.value = '';
  showMessage('Task added and saved.');
};

render();
