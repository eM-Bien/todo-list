import "./Task.css";

export function Task({ task, onStatusChange, onDelete }) {
  const selectId = `status-select-${task.id}`;

  return (
    <li className="task-container" aria-label={`Zadanie: ${task.text}`}>
      <h3
        className={`task-header ${task.status === "done" ? "task-done" : ""}`}
      >
        {task.text}
      </h3>
      <div className="task-actions">
        <label htmlFor={selectId} className="task-action hide">
          Status zadania
        </label>
        <select
          id={selectId}
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="planned">planned</option>
          <option value="in progress">in progress</option>
          <option value="done">done</option>
        </select>

        <button
          onClick={() => onDelete(task.id)}
          className="btn-delete"
          aria-label={`Usuń zadanie: ${task.text}`}
        >
          x
        </button>
      </div>
    </li>
  );
}
