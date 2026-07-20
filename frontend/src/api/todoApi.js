const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const handleResponse = async (res) => {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Request failed with status ${res.status}`);
  }
  return res.json();
};

export const fetchTodos = async () => {
  const res = await fetch(`${API_URL}/todos`);
  return handleResponse(res);
};

export const createTodo = async (title) => {
  const res = await fetch(`${API_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  return handleResponse(res);
};

export const updateTodo = async (id, updates) => {
  const res = await fetch(`${API_URL}/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return handleResponse(res);
};

export const deleteTodo = async (id) => {
  const res = await fetch(`${API_URL}/todos/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(res);
};
