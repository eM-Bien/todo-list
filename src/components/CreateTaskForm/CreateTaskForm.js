import { useState } from "react";
import "./CreateTaskForm.css";

export function CreateTaskForm({ onAdd, onClose }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text) return;

    const newTask = {
      id: Date.now(),
      text,
      status: "planned",
    };

    onAdd(newTask);
    setText("");
    onClose();
  };
  return (
    <div className="create-task-form-modal">
      <div className="create-task-form-container">
        <h2 className="create-task-form-header">Add new task</h2>

        <form className="create-task-form" onSubmit={handleSubmit}>
          <input
            className="create-task-form-input"
            type="text"
            value={text}
            placeholder="what are you planning to do?"
            onChange={(e) => setText(e.target.value)}
          />
          <button className="form-btn create-task-form-btn" type="sumbit">
            Add
          </button>
        </form>
        <button className="form-btn close-task-form-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
