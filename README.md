# Todo App

This is a course exercise: a small, responsive todo list built with semantic HTML, CSS, and vanilla JavaScript. Tasks can be added and deleted, and are saved in the browser's `localStorage`.

## Run the app

Open `index.html` in a modern web browser. The app does not need a server, database, or package installation.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Semantic page structure, task form, list, and footer |
| `style.css` | Layout, colors, and responsive mobile/tablet/desktop styles |
| `script.js` | Add/delete behavior, rendering, and browser storage |

## Notes

- Tasks are stored only in the current browser on the current device. They are not synced to an account or server.
- The app uses `textContent` when showing task names, so user-entered text is treated as text rather than HTML.

## Git basics

```text
git init
git add .
git commit -m "Build responsive todo app"
git remote add origin https://github.com/khizer-hayat-fed/todo-app.git
git push -u origin main
```
