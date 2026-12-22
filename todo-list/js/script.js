
// 1. Select HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const remainingCount = document.getElementById("remainingCount");
const totalCount = document.getElementById("totalCount");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");
const progressText = document.getElementById("progressText");
const clearCompleted = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter-btn");

// 2. Load saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// 3. Save tasks in localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 4. Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task as completed");

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        // Task text
        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        // Action buttons
        const actions = document.createElement("div");
        actions.className = "task-actions";

        // Edit button
        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "✎";
        editButton.setAttribute("aria-label", "Edit task");

        editButton.addEventListener("click", function() {
            editTask(task.id);
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "✕";
        deleteButton.setAttribute("aria-label", "Delete task");

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });

    // Update counters
    const remaining = tasks.filter(function(task) {
        return !task.completed;
    }).length;

    const completed = tasks.length - remaining;

    remainingCount.textContent =
        remaining + (remaining === 1 ? " task remaining" : " tasks remaining");

    totalCount.textContent = tasks.length + " total tasks";

    // Update progress
    const percentage = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    progressText.textContent = percentage + "%";

    // Show empty message when necessary
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    // Hide clear completed if there are no completed tasks
    clearCompleted.style.display =
        completed === 0 ? "none" : "block";
}

// 5. Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        errorMessage.textContent = "Please enter a task!";
        taskInput.focus();
        return;
    }

    const newTask = {
        id: Date.now() + Math.random(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    currentFilter = "all";
    updateFilterButtons();

    taskInput.value = "";
    errorMessage.textContent = "";

    displayTasks();
});

// 6. Mark a task as completed or active
function toggleTask(id) {
    tasks = tasks.map(function(task) {
        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    displayTasks();
}

// 7. Delete a task
function deleteTask(id) {
    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();
    displayTasks();
}

// 8. Edit a task
function editTask(id) {
    const task = tasks.find(function(task) {
        return task.id === id;
    });

    if (!task) {
        return;
    }

    const newText = prompt("Edit your task:", task.text);

    if (newText === null) {
        return;
    }

    if (newText.trim() === "") {
        alert("A task cannot be empty!");
        return;
    }

    task.text = newText.trim();

    saveTasks();
    displayTasks();
}

// 9. Filter tasks
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        updateFilterButtons();
        displayTasks();
    });
});

// 10. Update active filter button
function updateFilterButtons() {
    filterButtons.forEach(function(button) {
        button.classList.toggle(
            "active",
            button.dataset.filter === currentFilter
        );
    });
}

// 11. Clear all completed tasks
clearCompleted.addEventListener("click", function() {
    tasks = tasks.filter(function(task) {
        return !task.completed;
    });

    saveTasks();
    displayTasks();
});

// 12. Clear error message while typing
taskInput.addEventListener("input", function() {
    errorMessage.textContent = "";
});

// 13. Display saved tasks when page loads
displayTasks();
