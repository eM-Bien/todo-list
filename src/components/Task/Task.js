import "./Task.css";

export function Task({ task, onStatusChange, onDelete }) {
  return (
    <li key={task.id} className="task-container">
      <h3
        className={`task-header ${task.status === "done" ? "task-done" : ""}`}
      >
        {task.text}
      </h3>
      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="planned">planned</option>
          <option value="in progress">in progress</option>
          <option value="done">done</option>
        </select>

        <button onClick={() => onDelete(task.id)} className="btn-delete">
          x
        </button>
      </div>
    </li>
  );
}
