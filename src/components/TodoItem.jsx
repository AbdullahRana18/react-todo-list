import React, { useState } from 'react';
import { FaTrash, FaEdit, FaCheck, FaTimes } from 'react-icons/fa';

const TodoItem = ({ todo, toggleComplete, deleteTodo, editTodo }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(todo.text);

    const handleEditSubmit = (e) => {
        e.preventDefault();
        if (!editValue.trim()) return; // Prevent empty edit
        editTodo(todo.id, editValue);
        setIsEditing(false);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditValue(todo.text);
    };

    return (
        <div className={`flex items-center justify-between p-4 mb-3 bg-white shadow-sm rounded-lg transition-all duration-200 hover:shadow-md border-l-4 ${todo.completed ? 'border-green-500' : 'border-blue-500'}`}>
            <div className="flex items-center flex-grow pr-4">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300 mr-4 cursor-pointer"
                />

                {isEditing ? (
                    <form onSubmit={handleEditSubmit} className="flex-grow flex items-center">
                        <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="flex-grow px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 mr-2 text-gray-700"
                            autoFocus
                        />
                        <button type="submit" className="text-green-500 hover:text-green-600 mr-2 p-1" title="Save">
                            <FaCheck size={16} />
                        </button>
                        <button type="button" onClick={handleCancelEdit} className="text-red-500 hover:text-red-600 p-1" title="Cancel">
                            <FaTimes size={16} />
                        </button>
                    </form>
                ) : (
                    <span
                        className={`flex-grow text-lg ${todo.completed ? 'line-through text-gray-400' : 'text-gray-700'} cursor-pointer select-none`}
                        onClick={() => toggleComplete(todo.id)}
                    >
                        {todo.text}
                    </span>
                )}
            </div>

            {!isEditing && (
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="text-gray-400 hover:text-blue-500 transition-colors duration-200 p-2 rounded-full hover:bg-blue-50"
                        aria-label="Edit"
                        disabled={todo.completed}
                    >
                        <FaEdit size={18} />
                    </button>
                    <button
                        onClick={() => deleteTodo(todo.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors duration-200 p-2 rounded-full hover:bg-red-50"
                        aria-label="Delete"
                    >
                        <FaTrash size={18} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default TodoItem;
