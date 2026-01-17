import React, { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';

const TodoForm = ({ addTodo }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) {
            toast.error("Please enter a task!");
            return;
        }
        addTodo(input);
        setInput('');
    };

    return (
        <form onSubmit={handleSubmit} className="mb-6 flex items-center shadow-md rounded-lg overflow-hidden bg-white">
            <input
                type="text"
                placeholder="Add a new task..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-grow px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 transition-all duration-200"
            />
            <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 transition-colors duration-200 flex items-center justify-center cursor-pointer"
                aria-label="Add Todo"
            >
                <FaPlus size={20} />
            </button>
        </form>
    );
};

export default TodoForm;
