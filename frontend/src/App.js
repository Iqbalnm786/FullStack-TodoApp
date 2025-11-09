import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const API_URL = "http://127.0.0.1:5000/todos";

  // Fetch todos when the page loads
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  // Add a new todo
  const addTodo = async () => {
    if (!task) return;
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task }),
    });
    setTask("");
    refreshTodos();
  };

  // Toggle done/undone
  const toggleTodo = async (index) => {
    await fetch(`${API_URL}/${index}`, { method: "PUT" });
    refreshTodos();
  };

  // Delete a task
  const deleteTodo = async (index) => {
    await fetch(`${API_URL}/${index}`, { method: "DELETE" });
    refreshTodos();
  };

  // Refresh list
  const refreshTodos = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTodos(data);
  };

  // 👇 Everything below is inside the function now
  return (
  <div className="todo-container">
    <header>ToDo App</header>

    <div className="input-section">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="write your tasks here..."
      />
      <button onClick={addTodo} className="add-btn">
        Add Task
      </button>
    </div>

    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Tasks</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {todos.map((todo, i) => (
          <tr key={i}>
            <td>{i + 1}</td>
            <td>{todo.task}</td>
            <td className={todo.done ? "status-done" : "status-pending"}>
              {todo.done ? "Done" : "Pending"}
            </td>
            <td className="action-btns">
              {!todo.done ? (
                <button
                  className="done-btn"
                  onClick={() => toggleTodo(i)}
                >
                  ✅
                </button>
              ) : (
                <button
                  className="done-btn"
                  onClick={() => toggleTodo(i)}
                >
                  ↩️
                </button>
              )}
              <button
                className="delete-btn"
                onClick={() => deleteTodo(i)}
              >
                ❌
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

}

export default App;
