import React, { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (!text) return;
    setTodos([...todos, { text, done: false }]);
    setText("");
  };

  return (
    <div className="app">
      <h2>Todo List</h2>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter what you want to do"
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo, i) => (
          <li key={i}>
            <span
              style={{ textDecoration: todo.done ? "line-through" : "none" }}
              onClick={() => {
                const newTodos = [...todos];
                newTodos[i].done = !newTodos[i].done;
                setTodos(newTodos);
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() =>
                setTodos(todos.filter((_, index) => index !== i))
              }
            >
              x
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
