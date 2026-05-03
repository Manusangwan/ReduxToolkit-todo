import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddToDo() {
    const [input, setInput] = useState('');
    const dispatch = useDispatch();

    const todoHandaler = (e) => {
        e.preventDefault();
        dispatch(addTodo(input));
        setInput('');
    };

    return (
        <div>
            <form onSubmit={todoHandaler}>
                <input
                    type="text"
                    placeholder="Enter task..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}