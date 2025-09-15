import "./Header.css";

export function Header({ children }) {
  return (
    <header className="todo-header">
      <div className="todo-logo">
        <span role="img">&#128195;</span>
        <h1>To-do List</h1>
      </div>
      {children}
    </header>
  );
}
