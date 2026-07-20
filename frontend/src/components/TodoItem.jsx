import { useState } from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const saveEdit = async () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== todo.title) {
      await onEdit(todo._id, { title: trimmed });
    } else {
      setDraft(todo.title);
    }
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo._id, { completed: !todo.completed })}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />

      {isEditing ? (
        <input
          className="edit-input"
          type="text"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') saveEdit();
            if (e.key === 'Escape') {
              setDraft(todo.title);
              setIsEditing(false);
            }
          }}
        />
      ) : (
        <span className="todo-title" onDoubleClick={() => setIsEditing(true)}>
          {todo.title}
        </span>
      )}

      <div className="todo-actions">
        <button onClick={() => setIsEditing(true)} aria-label="Edit todo">
          Edit
        </button>
        <button onClick={() => onDelete(todo._id)} aria-label="Delete todo">
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
