import { useState, type JSX } from "react"
import { Todos } from "./components/Todos"
import { Footer } from "./components/Footer"
import { type FilterValue, type Todo as TodoType, type TodoTitle } from "./types"
import { TODO_FILTERS } from "./consts"
import { Header } from "./components/Header"

const mockTodos = [
  {
    id: "1",
    title: "Ver el facebook de Isui",
    completed: true,
  },
  {
    id: "2",
    title: "Aprendiendo React con TypeScript",
    completed: false,
  },
  {
    id: "3",
    title: "Sacate un churrito",
    completed: false,
  }
]

const App = (): JSX.Element => {
  const [todos, setTodos] = useState(mockTodos)
  const [filterSelected, setFilterSelected] = useState<FilterValue>(TODO_FILTERS.ALL)
  const [searchText, setSearchText] = useState('')

  const handleRemove = (id: string): void => {
    const newTodos = todos.filter(todo => todo.id !== id)
    setTodos(newTodos)
  }

  const handleCompleted = (
    { id, completed }: Pick<TodoType, 'id' | 'completed'>
  ): void => {
    const newTodos = todos.map(todo => {
      if (todo.id === id) {
        return {
          ...todo,
          completed
        }
      }
      return todo
    })
    setTodos(newTodos)
  }

  const handleFilterChange = (filter: FilterValue): void => {
    setFilterSelected(filter)
  }

  const handleSearchText = (text: string): void => {
    setSearchText(text)
  }

  const handleClearCompleted = (): void => {
    const newTodos = todos.filter(todo => !todo.completed)
    setTodos(newTodos)
  }

  const activeCount = todos.filter(todo => !todo.completed).length
  const completedCount = todos.length - activeCount

  const filteredTodos = todos
    .filter(todo => {
      if (filterSelected === TODO_FILTERS.ACTIVE) return !todo.completed
      if (filterSelected === TODO_FILTERS.COMPLETED) return todo.completed
      return todo
    })
    .filter(todo => todo.title.toLowerCase().includes(searchText.toLowerCase()))

  const handleAddTodo = ({ title }: TodoTitle): void => {
    const newTodo = {
      title,
      id: crypto.randomUUID(),
      completed: false
    }
    const newTodos = [...todos, newTodo]
    setTodos(newTodos)
  }

  return (
    <div className="todoapp">
      <Header
        onAddTodo={handleAddTodo}
        searchText={searchText}
        onSearchTextChange={handleSearchText}
      />
      <Todos
        onToggleCompleteTodo={handleCompleted}
        onRemoveTodo={handleRemove}
        todos={filteredTodos}
      />

      <Footer
        activeCount={activeCount}
        completedCount={completedCount}
        onClearCompleted={handleClearCompleted}
        filterSelected={filterSelected}
        handleFilterChange={handleFilterChange}
      />
    </div>
  )
}

export default App