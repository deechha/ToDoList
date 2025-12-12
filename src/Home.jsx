import React, { useState, useEffect } from 'react';
import axios from "axios";
import Create from './Create';
import "./index.css";

const Home = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = () => {
    axios.get("http://localhost:3001/get")
      .then(result => setTodos(result.data))
      .catch(err => console.log(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3001/delete/${id}`)
      .then(() => fetchTodos())
      .catch(err => console.log(err));
  };

  const handleToggle = (id) => {
    axios.put(`http://localhost:3001/toggle/${id}`)
      .then(() => fetchTodos())
      .catch(err => console.log(err));
  };

  return (
    <div className='container'>
      <h2>ToDo List</h2>
      <Create fetchTodos={fetchTodos} />
      {todos.length === 0 ? (
        <div><h2>No Record</h2></div>
      ) : (
        todos.map(todo => (
          <div className='todo-item' key={todo._id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo._id)}
            />
            <span className={todo.completed ? "completed" : ""}>{todo.task}</span>
            <button className="delete-btn" onClick={() => handleDelete(todo._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
};

export default Home;
