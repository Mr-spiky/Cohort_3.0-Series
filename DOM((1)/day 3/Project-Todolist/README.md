# Day 3 — Project Todolist (`Todo taraBhai`)

A vanilla JavaScript Todo List web app built using DOM manipulation (`document.createElement`, `append`, and event listeners).

## Features

- **Add Task**: Reads the text input, ignores empty/whitespace-only submissions, and creates a `.todoList` card containing the task title plus **Edit** and **Delete** buttons.
- **Edit Task**: Loads the selected task's text back into the input field and removes the old card so it can be re-added after editing.
- **Delete Task**: Removes the todo card from the DOM.

## Files

- `index.html` — Layout with `.heading` input/add controls and `.box` task container
- `style.css` — Dark-mode centered layout and `.todoList` card styles
- `script.js` — Task creation, validation, edit, and delete handlers

## How to Run

Open `index.html` directly in a browser (or use Live Server).
