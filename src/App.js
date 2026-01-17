import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  // Initialize todos from localStorage or empty array
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        return JSON.parse(savedTodos);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [filter, setFilter] = useState('All');

  // Persist to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: uuidv4(),
      text,
      completed: false
    };
    setTodos([newTodo, ...todos]);
    toast.success("Task added successfully!");
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
    toast.error("Task deleted!");
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
    toast.info("Task updated!");
  };

  const clearCompleted = () => {
    const activeTodos = todos.filter(todo => !todo.completed);
    if (activeTodos.length === todos.length) {
      toast.info("No completed tasks to clear.");
      return;
    }
    setTodos(activeTodos);
    toast.warn("Cleared completed tasks!");
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'Active') return !todo.completed;
    if (filter === 'Completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 font-sans text-gray-800">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-blue-600 mb-2">Todo List</h1>
          <p className="text-gray-500">Stay organized and productive</p>
        </header>

        <TodoForm addTodo={addTodo} />

        {/* Filters and Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-lg shadow-sm mb-6 gap-4">
          <div className="flex space-x-2">
            {['All', 'Active', 'Completed'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${filter === f
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={clearCompleted}
            className="text-sm text-red-500 hover:text-red-700 hover:underline transition-colors"
          >
            Clear Completed
          </button>
        </div>

        <TodoList
          todos={filteredTodos}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />

        {/* Stats Footer */}
        <div className="mt-6 text-center text-gray-400 text-sm">
          {todos.length > 0 ? (
            <p>{activeCount} {activeCount === 1 ? 'task' : 'tasks'} remaining</p>
          ) : (
            <p>Start your day by adding a task!</p>
          )}
        </div>

      </div>

      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;
