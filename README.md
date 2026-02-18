# To Do List

A simple, warm-themed to do list web app. Add tasks, mark them complete, remove them, and clear completed items. Your list is saved in the browser (localStorage) so it persists across sessions.

## Features

- **Add tasks** — Type in the input and press Enter or click Add.
- **Complete / uncomplete** — Use the checkbox on each task.
- **Delete** — Click the × on a task to remove it.
- **Clear completed** — Use the footer button to remove all completed tasks.
- **Persistent** — Data is stored in `localStorage` so your list survives refreshes.

## Run locally

Open `index.html` in a browser (double-click or use “Open with” your browser). Or serve the folder with any static server, for example:

```bash
# Python
python -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000` (or the port shown).
