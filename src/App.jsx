import { useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  const addTask = () => {
    const trimmedTask = task.trim()

    if (!trimmedTask) return

    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: crypto.randomUUID(),
        text: trimmedTask,
        completed: false,
        priority: 'normal',
      },
    ])

    setTask('')
  }

  const deleteTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.filter((currentTask) => currentTask.id !== id)
    )
  }

  const toggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((currentTask) =>
        currentTask.id === id
          ? { ...currentTask, completed: !currentTask.completed }
          : currentTask
      )
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    addTask()
  }

  return (
    <main className="app">
      <section className="todo-container">
        <h1>To-Do List</h1>

        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="Enter a task..."
            aria-label="Task"
          />

          <button type="submit">Add Task</button>
        </form>

        <ul className="task-list">
          {tasks.map((currentTask) => (
            <li
              key={currentTask.id}
              className={`task-item ${
                currentTask.completed ? 'completed' : ''
              }`}
            >
              <span
                onClick={() => toggleTask(currentTask.id)}
                className="task-text"
              >
                {currentTask.text}
              </span>

              <button
                type="button"
                onClick={() => deleteTask(currentTask.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && (
          <p className="empty-message">No tasks yet.</p>
        )}
      </section>
    </main>
  )
}

export default App