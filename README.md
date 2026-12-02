# TaskPilot

TaskPilot is a local-first project workspace for planning software releases. Organize tasks on a Kanban board, track progress through checklists, and see scheduled work on a monthly calendar.

## Application Preview

[Live demo on GitHub Pages](https://tashfeenj27.github.io/TaskPilot/) (pending deployment verification).

### Light mode dashboard

![TaskPilot light mode dashboard showing the project overview and Kanban board](./screenshot.png)

### Dark mode dashboard

![TaskPilot project overview and Kanban board in dark mode](./dark-mode.png)

### Calendar view

![TaskPilot monthly calendar showing scheduled tasks](./calendar.png)

### Task details and checklists

![TaskPilot task editor showing task details and checklist items](./task-details.png)

## Features

- Drag tasks between columns and reorder columns with a mouse, touch, or keyboard. Set work-in-progress limits per column.
- Create, edit, and delete tasks with descriptions, color-coded labels, priorities, and due dates. Add, rename, complete, or remove checklist items in the task editor. Saved completion appears on the card.
- See total tasks, completed tasks, in-progress tasks, overdue tasks, and completion percentage across the entire board. Column status controls how tasks are counted. Use a column’s action menu to set its status. Tasks due before today are overdue unless they are in a completed column.
- Browse scheduled tasks in the calendar and open them directly. Search and filter by priority or label in either view.
- Undo and redo board edits, export and import JSON backups, and switch between light and dark themes. Light mode is the default.
- Start with the synthetic Product Launch demo. It includes accessibility, performance, and QA work with sample checklists and dates.

## Technology stack

| Area | Technology |
| --- | --- |
| User interface | React, TypeScript, and CSS |
| Drag-and-drop | dnd-kit |
| Development and production build | Vite |
| Tests and linting | Vitest, Testing Library, and ESLint |
| Persistence | Browser local storage and JSON backups |

## Getting started

Install Node.js 24 LTS (24.15 or later) and run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open `http://localhost:5173` or the URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the Vitest suite |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check and build the static app into `dist/` |
| `npm run preview` | Serve the production build locally at `/TaskPilot/` |

TaskPilot stores board data and theme preferences in the current browser’s local storage. Export a JSON backup to move a board to another browser or origin.

## Verification

| Check | Last recorded result |
| --- | --- |
| `npm test` | 34 tests passed across 6 files, including checklist persistence, legacy board loading, and project statistics |
| `npm run lint` | Passed |
| `npm run build` | Passed |
| `npm audit` | 0 vulnerabilities reported after compatible dependency updates |
| Headless Chrome | Verified pointer drag-and-drop, statistics updates, undo and redo, theme switching, and board and calendar layouts at 390px |

Touch and keyboard dragging were outside the browser smoke check.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| N | Add a task to the first column |
| / | Focus search |
| T | Toggle light or dark mode |
| Ctrl/Cmd + Z | Undo |
| Ctrl/Cmd + Shift + Z or Ctrl/Cmd + Y | Redo |
| Space, then arrows | Pick up and move a focused task or column |
| Enter | Open a focused task |
| ? | Show keyboard shortcuts |

## Original contributions and compatibility

TaskPilot builds on [Flowboard by nvmchris](https://github.com/nvmchris/flowboard). It retains the original Kanban editor, drag-and-drop, filtering, undo history, and JSON workflow. TaskPilot adds the project overview, configurable column statuses, task checklists, monthly calendar, redesigned light and dark workspace, updated demo board, and regression tests for statistics, legacy data, and checklist persistence.

Existing boards on the same origin load from the original storage key. Version 1 Flowboard exports can also be imported through **Board actions**. For older boards, TaskPilot recognizes the original Done and In Progress columns and common equivalents by name. Use the column action menu to assign a status to custom columns.

## Licence

[MIT](LICENSE) © 2026 nvmchris.
