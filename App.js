import React, { useState } from "react";
import "./App.css";

/*
  Todo List Description:
  ---------------------
  A Todo List is a simple task management tool that helps users
  organize and track their daily tasks. Users can:
    - Add tasks they need to complete
    - Mark tasks as completed using checkboxes
    - Delete tasks that are no longer needed
  This improves productivity and organization by giving users a
  clear view of pending and completed tasks.
*/

function App() {
  // State to store the current input task
  const [task, setTask] = useState("");
  // State to store all tasks
  const [todos, setTodos] = useState([]);

  // Add a new task
  const addTask = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { text: task, completed: false }]);
    setTask("");
  };

  // Toggle task completion
  const toggleTask = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  };

  // Delete a task
  const deleteTask = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  return (
    <div className="dashboard">
      <h1>React Todo List Dashboard</h1>

      {/* Input field and Add button */}
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Display the list of tasks */}
      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className="todo-item">
            {/* Checkbox to mark task complete */}
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTask(index)}
            />
            <span className={todo.completed ? "completed" : ""}>
              {todo.text}
            </span>
            {/* Delete button */}
            <button className="delete-btn" onClick={() => deleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;