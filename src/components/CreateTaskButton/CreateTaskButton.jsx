import "./CreateTaskButton.css";

export function CreateTaskButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="create-task-btn"
      aria-label="Dodaj zadanie"
    >
      + Add new task
    </button>
  );
}
