import { useEffect, useState } from "react";

const STORAGE_KEY = "todo-app-tasks";

const loadTasks = () => {
  const savedTasks = localStorage.getItem(STORAGE_KEY);

  if (!savedTasks) {
    return [];
  }

  try {
    const parsedTasks = JSON.parse(savedTasks);

    if (!Array.isArray(parsedTasks)) {
      throw new Error("Saved tasks must be an array.");
    }

    return parsedTasks;
  } catch (error) {
    console.warn("Saved tasks could not be loaded. Starting with an empty list.", error);
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
};

const App = () => {
  const [tasks, setTasks] = useState(loadTasks);
  const [taskText, setTaskText] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (event) => {
    event.preventDefault();
    const trimmedText = taskText.trim();

    if (!trimmedText) {
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      text: trimmedText,
      completed: false,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);
    setTaskText("");
  };

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  };

  return (
    <main className="page">
      <section className="todo-card" aria-labelledby="todo-heading">
        <h1 id="todo-heading">My To-Do List</h1>

        <form className="task-form" onSubmit={addTask}>
          <label htmlFor="task-input">Enter a task</label>
          <div className="task-form-controls">
            <input
              id="task-input"
              type="text"
              value={taskText}
              onChange={(event) => setTaskText(event.target.value)}
              placeholder="Example: Complete JavaScript assignment"
              autoComplete="off"
            />
            <button type="submit">Add</button>
          </div>
        </form>

        {tasks.length > 0 ? (
          <ul className="task-list" aria-label="Tasks">
            {tasks.map((task) => (
              <li className="task-item" key={task.id}>
                <label className="task-check">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span className={task.completed ? "task-text completed" : "task-text"}>
                    {task.text}
                  </span>
                </label>
                <button
                  className="delete-button"
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete ${task.text}`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-message" role="status">
            No tasks yet. Add your first task above.
          </p>
        )}
      </section>
    </main>
  );
};

export default App;
