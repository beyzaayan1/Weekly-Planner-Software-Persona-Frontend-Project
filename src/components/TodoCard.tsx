import { type Todo } from "../interfaces/todo"

interface Props {
  todo: Todo
  onToggle: (id: number, completed: boolean) => void
  onEdit: () => void
  onDelete: (id: number) => void
}

const getEndTime = (startTime: string, duration: number): string => {
  const [hours, minutes] = startTime.split(":").map(Number)
  const totalMinutes = hours * 60 + minutes + duration * 60
  const endH = String(Math.floor((totalMinutes / 60) % 24)).padStart(2, "0")
  const endM = String(totalMinutes % 60).padStart(2, "0")
  return `${endH}:${endM}`
}

const TodoCard = ({ todo, onToggle, onEdit, onDelete }: Props) => (
  <div className={`card${todo.completed ? " done" : ""}`}>
    <div className="card-content">
      <div className="card-title">{todo.title}</div>
      <div className="card-meta">
        {todo.time} – {getEndTime(todo.time, todo.duration)} · {todo.duration}h
      </div>
    </div>
    <div className="card-actions">
      <button className="btn-card" onClick={onEdit}>Edit</button>
      <button className="btn-card success" onClick={() => onToggle(todo.id, !todo.completed)}>
        {todo.completed ? "Undo" : "Done"}
      </button>
      <button className="btn-card danger" onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  </div>
)

export default TodoCard
