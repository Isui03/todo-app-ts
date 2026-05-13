// interface Props {
//   id: number;
//   title: string;
//   completed: boolean;
// }
import { type Todo as TodoType } from "./types";

interface Props extends TodoType {
  onToggleCompleteTodo: ({ id, completed }: Pick<TodoType, 'id' | 'completed'>) => void
  onRemoveTodo: (id: string) => void
};

export const Todo: React.FC<Props> = ({ id, title, completed, onRemoveTodo, onToggleCompleteTodo }) => {
  const checkboxId = `todo-checkbox-${id}`;

  return (
    <div className="view">
      <input
        id={checkboxId}
        className="toggle"
        type="checkbox"
        checked={completed}
        onChange={(event) => {
          onToggleCompleteTodo({ id, completed: event.target.checked })
        }}
      />
      <label htmlFor={checkboxId}>
        {title}
      </label>
      <button
        className="destroy"
        aria-label="Borrar tarea"
        onClick={() => {
          onRemoveTodo(id)
        }}
      />
    </div>
  );
};