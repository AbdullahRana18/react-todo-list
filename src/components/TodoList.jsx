import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, toggleComplete, deleteTodo, editTodo }) => {
    if (todos.length === 0) {
        return (
            <div className="text-center py-10">
                <p className="text-gray-500 text-lg">No tasks found. Add one to get started!</p>
            </div>
        );
    }

    return (
        <div className="mt-4">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    toggleComplete={toggleComplete}
                    deleteTodo={deleteTodo}
                    editTodo={editTodo}
                />
            ))}
        </div>
    );
};

export default TodoList;
