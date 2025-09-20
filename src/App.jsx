import { useState, useEffect } from "react"
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('todos')
      return saved ? JSON.parse(saved) : []
    }
    catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  function addTodo(text) {
    const newTodo = { id: Date.now(), text, completed: false }
    setTodos(prev => [newTodo, ...prev])
  }

  function toggleTodo(id) {
    setTodos(prev => prev.map(t => (
      t.id  == id ? { ...t, completed: !t.completed } : t
    )))
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  function editTodo(id, newText) {
    setTodos(prev => prev.map(t => (
      t.id === id ? { ...t, text: newText } : t
    )))
  }

  return (
    <div className="app">
      <div className="todo-container">
        <h1>Todo App</h1>
        <TodoInput onAdd={addTodo} />
        <TodoList
           todos={todos}
           onToggle={toggleTodo}
           onDelete={deleteTodo}
           onEdit={editTodo}
           />
      </div>
    </div>
  )
}