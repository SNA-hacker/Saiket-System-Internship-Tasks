const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const completedList = document.getElementById('completedList');

addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskText}</span>
        <div class="task-buttons">
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
            <button class="done-btn">Done</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = '';

    const editBtn = li.querySelector('.edit-btn');
    const deleteBtn = li.querySelector('.delete-btn');
    const doneBtn = li.querySelector('.done-btn');

    editBtn.addEventListener('click', () => {
        const newTask = prompt("Edit task:", li.querySelector('span').textContent);
        if (newTask) li.querySelector('span').textContent = newTask;
    });

    deleteBtn.addEventListener('click', () => li.remove());

    doneBtn.addEventListener('click', () => {
        li.classList.toggle('done');
        if (li.classList.contains('done')) {
            completedList.appendChild(li);
        } else {
            taskList.appendChild(li);
        }
    });
});