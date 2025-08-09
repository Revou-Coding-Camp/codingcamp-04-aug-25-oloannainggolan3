document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const taskInput = document.getElementById('task-input');
    const dateInput = document.getElementById('date-input');
    const filterInput = document.getElementById('filter-input');
    const todoList = document.querySelector('#todo-list tbody');
    const deleteAll = document.getElementById('delete-all');
    let tasks = [];

    // Tambah task
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskText = taskInput.value.trim();
        const taskDate = dateInput.value;

        if (taskText && taskDate) {
            tasks.push({ text: taskText, date: taskDate, status: 'Pending' });
            taskInput.value = '';
            dateInput.value = '';
            renderTasks();
        }
    });

    // Filter task
    filterInput.addEventListener('input', () => {
        renderTasks(filterInput.value.toLowerCase());
    });

    // Hapus semua
    deleteAll.addEventListener('click', () => {
        tasks = [];
        renderTasks();
    });

    // Render task
    function renderTasks(filter = '') {
        todoList.innerHTML = '';
        const filteredTasks = tasks.filter(task =>
            task.text.toLowerCase().includes(filter)
        );

        if (filteredTasks.length === 0) {
            todoList.innerHTML = '<tr><td colspan="4">No task found</td></tr>';
            return;
        }

        filteredTasks.forEach((task, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${task.text}</td>
                <td>${task.date}</td>
                <td>${task.status}</td>
                <td><button class="delete-btn" data-index="${index}">Delete</button></td>
            `;
            todoList.appendChild(row);
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                tasks.splice(btn.dataset.index, 1);
                renderTasks(filter);
            });
        });
    }
});
