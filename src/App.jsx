import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'todoapp.todos.v1'

function readTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch {
    return []
  }
}

function writeTodos(todos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch {
    // Ignore write errors (e.g. private mode / storage disabled)
  }
}

function newTodo(text) {
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
    createdAt: Date.now(),
  }
}

export default function App() {
  const [todos, setTodos] = useState(() => readTodos())
  const [draft, setDraft] = useState('')

  const remainingCount = useMemo(
    () => todos.reduce((acc, t) => acc + (t.completed ? 0 : 1), 0),
    [todos],
  )

  useEffect(() => {
    writeTodos(todos)
  }, [todos])

  function onAddTodo(e) {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setTodos((prev) => [...prev, newTodo(text)])
    setDraft('')
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    )
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }

  const anyCompleted = todos.some((t) => t.completed)

  return (
    <div className="app">
      <main className="card">
        <header className="header">
          <h1>Todo App</h1>
          <p className="subtitle">Simple React todo list with localStorage.</p>
        </header>

        <form className="composer" onSubmit={onAddTodo}>
          <input
            className="input"
            value={draft}
            placeholder="Add a task..."
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Todo text"
          />
          <button className="button" type="submit">
            Add
          </button>
        </form>

        <section className="list" aria-label="Todo list">
          {todos.length === 0 ? (
            <div className="empty">No todos yet. Add your first task.</div>
          ) : (
            <ul className="ul">
              {todos.map((t) => (
                <li key={t.id} className={`li ${t.completed ? 'done' : ''}`}>
                  <label className="row">
                    <input
                      type="checkbox"
                      checked={!!t.completed}
                      onChange={() => toggleTodo(t.id)}
                      aria-label={`Mark todo "${t.text}" as complete`}
                    />
                    <span className="text">{t.text}</span>
                  </label>
                  <button
                    className="iconButton"
                    type="button"
                    onClick={() => deleteTodo(t.id)}
                    aria-label={`Delete todo "${t.text}"`}
                    title="Delete"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="footer">
          <div className="meta">
            <strong>{remainingCount}</strong> items left
          </div>
          <div className="footerActions">
            <button
              className="button secondary"
              type="button"
              onClick={clearCompleted}
              disabled={!anyCompleted}
            >
              Clear completed
            </button>
          </div>
        </footer>
      </main>
    </div>
  )
}

