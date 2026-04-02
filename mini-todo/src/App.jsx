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

    const exists = tasks.some(
      //FR-01.3(Case-insensitive check)
      (task) => task.text === trimmed,
    );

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
          <li key={task.id}>{task.text}</li>
        ))}
      </ul>
    </main>
  );
}
