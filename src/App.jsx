import { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

const STORAGE_KEY = 'todo-app-items';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const handleAdd = (title) => {
    setTodos((current) => [
      { id: crypto.randomUUID(), title, completed: false },
      ...current,
    ]);
  };

  const handleToggle = (id) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todo-shell">
      <section className="todo-panel">
        <p className="eyebrow">TODO Application</p>
        <h1>Task Tracker</h1>
        <p className="subtitle">This is a separate React app with its own components folder.</p>
        <TodoForm onAdd={handleAdd} />
        <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
      </section>
    </div>
  );
}

export default App;
