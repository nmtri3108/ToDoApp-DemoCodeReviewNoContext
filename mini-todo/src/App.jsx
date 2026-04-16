import { useState } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [input, setInput] = useState("");

  function addTask(text) {
    const trimmed = text.trim();

    if (!trimmed) {
      setError("Task name cannot be empty.");
      return;
    }

    if (trimmed.length > 50) {
      setError("Max 50 characters allowed.");
      return;
    }

    const exists = tasks.some((task) => task.text === trimmed);

    if (exists) {
      setError("This task already exists.");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setError("");
    setInput("");
  }

  const toggleTask = (id) => {
    const taskIndex = tasks.findIndex((t) => t.id === id);
    if (taskIndex > -1) {
      tasks[taskIndex].completed = !tasks[taskIndex].completed;
      setTasks([...tasks]);
    }
  };
  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <main className="todo-app">
      <h1>Smart Todo Manager</h1>

      <div className="task-entry">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (error) setError("");
          }}
          placeholder="Enter a new task"
          aria-label="New task"
        />
        <button onClick={() => addTask(input)}>Add</button>
      </div>

      {error && <p className="error">{error}</p>}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? "task-completed" : ""}>
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              <span>{task.text}</span>
            </label>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
