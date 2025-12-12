import React, { useState } from 'react';
import axios from "axios";

const Create = ({ fetchTodos }) => {
    const [task, setTask] = useState(""); // initialize as empty string

    const handleAdd = () => {
        if (task.trim() === "") return; // prevent empty tasks

        axios.post("http://localhost:3001/add", { task })
            .then(result => {
                setTask("");        // clear input
                fetchTodos();       // refresh the list in Home
            })
            .catch(err => console.log(err));
    }

    return (
        <div className='create-container'>
            <input
                type="text"
                className='in'
                value={task}                   // controlled input
                onChange={(e) => setTask(e.target.value)}
                placeholder="Add new todo"
            />
            <button
                type='button'
                onClick={handleAdd}
                className='btn'
            >
                Add
            </button>
        </div>
    )
}

export default Create;
