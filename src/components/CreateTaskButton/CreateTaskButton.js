import "./CreateTaskButton.css";

export function CreateTaskButton({ onClick }) {
  return (
    <button onClick={onClick} className="create-task-btn">
      + Add new task
    </button>
  );
}
