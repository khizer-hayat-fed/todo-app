// This is the name used to store this app's tasks in the browser's localStorage.
const STORAGE_KEY = "my-todo-list-tasks";

// Find the task form in index.html so JavaScript can listen for submissions.
const form = document.querySelector("#todo-form");
// Find the text box where the user types a new task.
const input = document.querySelector("#todo-input");
// Find the list element where task rows will be displayed.
const list = document.querySelector("#todo-list");
// Find the message shown when there are no tasks.
const emptyState = document.querySelector("#empty-state");
// Find the label that displays how many tasks there are.
const taskCount = document.querySelector("#task-count");
// Find the area used to show errors or other helpful messages.
const statusMessage = document.querySelector("#status-message");

// Read the saved tasks from the browser and return them as an array.
function loadTasks() {
    // Storage access or JSON parsing can fail, so handle those errors here.
    try {
        // Get the saved text for this app from the browser's localStorage.
        const savedTasks = localStorage.getItem(STORAGE_KEY);
        // If nothing has been saved yet, start with an empty task list.
        if (savedTasks === null) {
            return [];
        }

        // Convert the saved JSON text back into JavaScript data.
        const tasks = JSON.parse(savedTasks);
        // Check that the saved data is a list and each task has an ID and text.
        if (!Array.isArray(tasks) || !tasks.every(
            (task) => task && typeof task.id === "string" && typeof task.text === "string"
        )) {
            // Treat unexpected data as an error instead of using invalid tasks.
            throw new Error("Saved tasks have an invalid format.");
        }

        // Return the validated tasks so the app can display them.
        return tasks;
    } catch (error) {
        // Tell the user if tasks could not be read from browser storage.
        statusMessage.textContent = "Could not load saved tasks. Your browser storage may be unavailable or corrupted.";
        // Log technical details to the browser's developer console.
        console.error("Could not load todo tasks:", error);
        // Continue with an empty list when saved data cannot be loaded.
        return [];
    }
}

// Load saved tasks once when this JavaScript file starts running.
let tasks = loadTasks();

// Save the current task list so it is still available after a page reload.
function saveTasks() {
    // Storage access or JSON conversion can fail, so handle those errors here.
    try {
        // Convert the tasks into JSON text and save them in the browser.
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        // Return true to indicate that saving succeeded.
        return true;
    } catch (error) {
        // Tell the user that the change was made but could not be saved.
        statusMessage.textContent = "Your change is shown, but it could not be saved in this browser.";
        // Log technical details to the browser's developer console.
        console.error("Could not save todo tasks:", error);
        // Return false to indicate that saving failed.
        return false;
    }
}

// Draw the current tasks in the page, including the empty message and task count.
function renderTasks() {
    // Remove old rows so the list can be rebuilt from the latest tasks array.
    list.replaceChildren();

    // Go through each task and create one row for it.
    tasks.forEach((task) => {
        // Create a list item to hold this task's text and delete button.
        const item = document.createElement("li");
        // Give the list item a CSS class for its appearance.
        item.className = "todo-item";

        // Create a paragraph to display the task's text.
        const text = document.createElement("p");
        // Give the paragraph a CSS class for its appearance.
        text.className = "todo-text";
        // Set the task text as plain text, not HTML, for safe display.
        text.textContent = task.text;

        // Create a button that will delete this task.
        const deleteButton = document.createElement("button");
        // Give the button a CSS class for its appearance.
        deleteButton.className = "delete-button";
        // Make sure this button does not submit the add-task form.
        deleteButton.type = "button";
        // Set the visible label shown on the button.
        deleteButton.textContent = "Delete";
        // Give screen readers a label that identifies which task will be deleted.
        deleteButton.setAttribute("aria-label", `Delete task: ${task.text}`);
        // Call deleteTask with this task's ID when the button is clicked.
        deleteButton.addEventListener("click", () => deleteTask(task.id));

        // Put the task text and delete button inside the list item.
        item.append(text, deleteButton);
        // Add the finished row to the task list on the page.
        list.append(item);
    });

    // Show the empty-state message only when the task list has no tasks.
    emptyState.hidden = tasks.length > 0;
    // Update the count and use "task" for one item and "tasks" otherwise.
    taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
}

// Listen for the user submitting the form to add a task.
form.addEventListener("submit", (event) => {
    // Stop the browser from reloading the page when the form is submitted.
    event.preventDefault();
    // Read the input and remove spaces from the beginning and end.
    const text = input.value.trim();

    // Do not add a task if the input is empty or only contains spaces.
    if (!text) {
        // Tell the user to type a task.
        statusMessage.textContent = "Enter a task before adding it.";
        // Put the cursor back in the input so they can type.
        input.focus();
        // Stop here because there is no task to add.
        return;
    }

    // Add a new task object to the in-memory task list.
    tasks.push({
        // Make an ID from the current time and a random string to identify this task.
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        // Store the trimmed text the user entered.
        text
    });

    // Clear any old error or status message.
    statusMessage.textContent = "";
    // Save the updated task list to the browser.
    saveTasks();
    // Redraw the list so the newly added task appears.
    renderTasks();
    // Clear the input box ready for another task.
    input.value = "";
    // Put the cursor back in the input for convenient typing.
    input.focus();
});

// Delete one task by its ID, save the updated list, and redraw the page.
function deleteTask(taskId) {
    // Keep every task except the one whose ID matches taskId.
    tasks = tasks.filter((task) => task.id !== taskId);
    // Clear any old error or status message.
    statusMessage.textContent = "";
    // Save the task list after removing the selected task.
    saveTasks();
    // Redraw the list so the deleted task disappears.
    renderTasks();
}

// Draw saved tasks (or the empty state) when the page first opens.
renderTasks();