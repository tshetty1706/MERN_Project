# My To-Do List

A simple React + Vite front-end To-Do app. Tasks are saved in the browser with
`localStorage`, so no backend or database is required.

## Run Locally

```bash
cd "WEEK 4/MINI-PROJECT/todo-app"
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production Build

```bash
npm run build
npm run preview
```

## Folder Structure

```text
todo-app/
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Assignment Workflow

### 1. Analyze

The app allows a user to enter, add, complete, uncomplete, and delete tasks.
The browser stores the task array so the list remains after a refresh.

### 2. Plan

- **HTML:** Vite provides the root element in `index.html`.
- **CSS:** A centered card, form, task list, and responsive rules create the
  light interface.
- **React:** `App` owns the task array and input text with `useState`.
- **Storage:** `localStorage` stores the array as JSON.

### 3. Implement

The form handles both button clicks and Enter key submissions. Empty tasks are
ignored. Every task is an object with a unique `id`, `text`, and `completed`
state.

### 4. Test

Use the testing checklist below.

### 5. Explain

The beginner-friendly code examples and concepts are explained below.

## Task Data Structure

Each task is stored as an object:

```javascript
{
  id: "unique-id",
  text: "Complete JavaScript assignment",
  completed: false
}
```

The task array is stored in React state:

```javascript
const [tasks, setTasks] = useState(loadTasks);
```

## Adding Tasks

The form submit handler receives an event and prevents the page from refreshing:

```javascript
const addTask = (event) => {
  event.preventDefault();
};
```

The input is trimmed. If it is empty, the task is not added. A new task object
is appended with an array spread:

```javascript
setTasks((currentTasks) => [...currentTasks, newTask]);
```

Because the form has `onSubmit`, pressing Enter in the input performs the same
action as clicking Add.

## Rendering Tasks

The task array is rendered with `.map()`:

```jsx
tasks.map((task) => (
  <li key={task.id}>{task.text}</li>
))
```

The `key` uses the task's unique ID. React uses it to identify each list item.

## Completing and Uncompleting Tasks

The checkbox calls `toggleTask(task.id)`. `.map()` creates a new array and
changes only the matching task:

```javascript
currentTasks.map((task) =>
  task.id === taskId ? { ...task, completed: !task.completed } : task,
)
```

The completed state controls the strikethrough CSS class.

## Deleting Tasks

The delete handler uses `.filter()`:

```javascript
currentTasks.filter((task) => task.id !== taskId)
```

The resulting array contains every task except the selected ID.

## localStorage and JSON

`localStorage` stores strings. `JSON.stringify()` converts the task array into
a JSON string:

```javascript
localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
```

`JSON.parse()` converts the saved JSON string back into an array:

```javascript
const parsedTasks = JSON.parse(savedTasks);
```

The `useEffect` hook saves the tasks whenever the `tasks` state changes:

```javascript
useEffect(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}, [tasks]);
```

The initial state is loaded by `loadTasks()`. Invalid saved JSON is removed and
the app starts with an empty task list.

## Topics Covered

- React components and JSX
- `useState` and `useEffect`
- Controlled form input
- `onSubmit`, `onChange`, and `onClick`
- Arrow functions
- Arrays and objects
- `.map()` and `.filter()`
- Conditional rendering
- Unique IDs with `crypto.randomUUID()`
- `localStorage`
- `JSON.stringify()` and `JSON.parse()`
- Responsive CSS

## Testing Checklist

- [ ] Run `npm install` and `npm run dev`.
- [ ] Add a task with the Add button.
- [ ] Add a task by pressing Enter.
- [ ] Try adding an empty or whitespace-only task.
- [ ] Confirm the input clears after adding a task.
- [ ] Add multiple tasks.
- [ ] Mark a task complete and confirm the strikethrough.
- [ ] Mark it incomplete again.
- [ ] Delete one task and confirm the others remain.
- [ ] Refresh the page and confirm saved tasks remain.
- [ ] Test mobile, tablet, and desktop widths.
- [ ] Run `npm run build`.