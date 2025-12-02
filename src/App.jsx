import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import TodoInput from './components/TodoInput/TodoInput'
import Filters from './components/Filters/Filters'
import TodoList from './components/TodoList/TodoList'

function App() {
  const [todos, setTodos] = useState([])
  const [inputVisible, setInputVisible] = useState(false)
  const [filter, setFilter] = useState('all')

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      done: false
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, done: !todo.done }
      }
      return todo
    })
    setTodos(updatedTodos)
  }


  const deleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id)
    setTodos(filteredTodos)
  }

  const toggleInput = () => {
    setInputVisible(!inputVisible)
  }

 
  const getFilteredTodos = () => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.done)
    }
    if (filter === 'performed') {
      return todos.filter((todo) => todo.done)
    }
    return todos
  }

  return (
    <div id="todo">
      <Header toggleInput={toggleInput} />
      <TodoInput visible={inputVisible} addTodo={addTodo} />
      <Filters setFilter={setFilter} />
      <TodoList 
        todos={getFilteredTodos()} 
        toggleTodo={toggleTodo} 
        deleteTodo={deleteTodo} 
      />
    </div>
  )
}

export default App
