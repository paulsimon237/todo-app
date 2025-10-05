document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskButton = document.getElementById('add-task-button');
    const taskList = document.getElementById('task-list');
    const clearAllButton = document.getElementById('clear-all-button');
    const listTitle = document.getElementById('list-title');

    // Load tasks and title from local storage
    loadTasks();
    loadTitle();

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText !== '') {
            createTaskElement({ text: taskText, completed: false });
            taskInput.value = '';
            saveTasks();
        }
    }

    function createTaskElement(task) {
        const listItem = document.createElement('li');
        if (task.completed) {
            listItem.classList.add('completed');
        }

        listItem.innerHTML = `
            <span class="task-text">${task.text}</span>
            <button class="delete-button">X</button>
        `;
        taskList.appendChild(listItem);

        // Add event listener for marking as completed
        listItem.querySelector('.task-text').addEventListener('click', () => {
            listItem.classList.toggle('completed');
            saveTasks();
        });

        // Add event listener for deleting task
        listItem.querySelector('.delete-button').addEventListener('click', () => {
            taskList.removeChild(listItem);
            saveTasks();
        });
    }

    // Event listener for adding task button
    addTaskButton.addEventListener('click', addTask);

    // Event listener for adding task with Enter key
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Event listener for clearing all tasks
    clearAllButton.addEventListener('click', () => {
        taskList.innerHTML = '';
        saveTasks();
    });

    // Save tasks to local storage
    function saveTasks() {
        const tasks = [];
        taskList.querySelectorAll('li').forEach(listItem => {
            tasks.push({
                text: listItem.querySelector('.task-text').innerText,
                completed: listItem.classList.contains('completed')
            });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Load tasks from local storage
    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks'));
        if (tasks) {
            tasks.forEach(task => createTaskElement(task));
        }
    }

    // Save title to local storage
    function saveTitle() {
        localStorage.setItem('listTitle', listTitle.innerText);
    }

    // Load title from local storage
    function loadTitle() {
        const savedTitle = localStorage.getItem('listTitle');
        if (savedTitle) {
            listTitle.innerText = savedTitle;
        }
    }

    // Make list title editable
    listTitle.addEventListener('blur', saveTitle);
});
