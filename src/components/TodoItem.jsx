import { useState } from "react";

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [value, setValue] = useState(todo.text)

  function handleSave() {
    const trimmed = value.trim()
    if (!trimmed) return
    onEdit(todo.id, trimmed)
    setIsEditing(false)
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="left">
        <input 
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        />
        {isEditing ? (
          <input 
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSave()}
          />
        ) : (
          <span>{todo.text}</span>
        )}
      </div>

      <div className="actions">
        {isEditing ? (
          <>
             <button onClick={handleSave}>Save</button>
             <button 
             onClick={() => { 
              setIsEditing(false);
              setValue(todo.text) }}>
                Cancel</button>
          </>
        ) : (
          <>
             <button onClick={() => setIsEditing(true)}>Edit</button>
             <button onClick={() => onDelete(todo.id)} className="delete">Delete</button>
          </>
        )}
      </div>
    </li>
  )
}