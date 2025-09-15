import { Task } from "../Task/Task";
import "./TasksList.css";

export function TasksList({ status, label, tasks, onStatusChange, onDelete }) {
  const tasksFilteredByStatus = tasks.filter((task) => task.status === status);
  const listHeadingId = `todo-list-${status}`;

  return (
    <section
      className="todo-tasks"
      aria-label={`Lista zadań o statusie: ${label}`}
    >
      <div className="todo-tasks-header">
        <h2 id={listHeadingId}>Status: {label}</h2>
      </div>
      <ul className="todo-list" aria-labelledby={listHeadingId}>
        {tasksFilteredByStatus.map((task) => (
          <Task
            key={task.id}
            task={task}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
}
