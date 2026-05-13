import { type TodoTitle } from "../types"
import { CreateTodo } from "./CreateTodo"

interface Props {
    // onAddTodo:(title:string)=>void
    onAddTodo: ({ title }: TodoTitle) => void
    searchText: string
    onSearchTextChange: (text: string) => void
}
export const Header: React.FC<Props> = ({onAddTodo, searchText, onSearchTextChange}) => {
    return (
        <header className="header">
            <h1>Todo<img
                style={{ width: '60px', height: 'auto' }}
                src="/images/ts.jpg" alt="" />
            </h1>
            <input
                className="search-todo"
                type="search"
                value={searchText}
                onChange={(event) => onSearchTextChange(event.target.value)}
                placeholder="Buscar tareas..."
                aria-label="Buscar tareas"
            />
            <CreateTodo saveTodo={onAddTodo} />
        </header>
    )
}