import { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import * as api from './api/todoApi.js';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTodos = async () => {
    try {
      setLoading(true);
      const data = await api.fetchTodos();
      setTodos(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAdd = async (title) => {
    const newTodo = await api.createTodo(title);
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleUpdate = async (id, updates) => {
    const updated = await api.updateTodo(id, updates);
    setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
  };

  const handleDelete = async (id) => {
    await api.deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <header>
        <h1>Todo</h1>
        <p className="subtitle">Simple MERN CRUD app</p>
      </header>

      <TodoForm onAdd={handleAdd} />

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p className="loading">Loading todos...</p>
      ) : (
        <>
          <TodoList
            todos={todos}
            onToggle={handleUpdate}
            onDelete={handleDelete}
            onEdit={handleUpdate}
          />
          {todos.length > 0 && (
            <p className="summary">
              {remaining} of {todos.length} remaining
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default App;
