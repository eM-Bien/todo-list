import { Task } from "../Task/Task";
import "./TasksList.css";

export function TasksList({ status, tasks, onStatusChange, onDelete }) {
  const tasksFilteredByStatus = tasks.filter((task) => task.status === status);

  return (
    <section className="todo-tasks">
      <div className="todo-tasks-header">
        <h2>Status: {status}</h2>
      </div>
      <ul className="todo-list">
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
