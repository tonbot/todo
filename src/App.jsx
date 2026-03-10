import { useMemo, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React basics", done: false },
    { id: 2, text: "Build a todo app", done: true },
  ]);
  const [input, setInput] = useState("");

  const remaining = useMemo(
    () => tasks.filter((task) => !task.done).length,
    [tasks]
  );

  const addTask = (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;

    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text, done: false },
    ]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const removeTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <main className="container">
      <h1>Todo List</h1>

      <form onSubmit={addTask} className="todo-form">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Add a task..."
          aria-label="Task name"
        />
        <button type="submit">Add</button>
      </form>

      <p className="summary">{remaining} task(s) left</p>

      <ul className="todo-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <span>{task.text}</span>
            </label>
            <button
              type="button"
              onClick={() => removeTask(task.id)}
              className="delete"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
