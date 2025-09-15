import { useEffect, useState } from "react";

import initialTasks from "./consts/initialTasks";
import STATUSES from "./consts/statuses";

import { CreateTaskButton } from "./components/CreateTaskButton/CreateTaskButton";
import { Header } from "./components/Header/Header";
import { TasksList } from "./components/TasksList/TasksList";
import { Main } from "./components/Main/Main";
import { CreateTaskForm } from "./components/CreateTaskForm/CreateTaskForm";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : initialTasks;
  });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleAddNewTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  const handleUpdateTaskStatus = (id, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  return (
    <>
      <Header>
        <CreateTaskButton onClick={() => setShowModal(true)} />
      </Header>
      <Main>
        {STATUSES.map(({ key, label }) => (
          <TasksList
            key={key}
            title={label}
            status={key}
            tasks={tasks}
            onStatusChange={handleUpdateTaskStatus}
            onDelete={handleDeleteTask}
          />
        ))}
        {showModal && (
          <CreateTaskForm
            onAdd={handleAddNewTask}
            onClose={() => setShowModal(false)}
          />
        )}
      </Main>
    </>
  );
}

export default App;
