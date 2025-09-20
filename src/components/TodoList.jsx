import TodoItem from './TodoItem'

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) 
    return 
  <p className="empty">No todos yet.</p>

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem
        key={todos.id}
        todo={todo}
        onToggle={onToggle}
        onDelete={onDelete}
        onEdit={onEdit}
        />

      ))}
    </ul>
  )
}