import { useEffect, useState } from "react";

import initialTasks from "./consts/initialTasks";
import STATUSES from "./consts/statuses";

import { CreateTaskButton } from "./components/CreateTaskButton/CreateTaskButton";
import { Header } from "./components/Header/Header";
import { TasksList } from "./components/TasksList/TasksList";
import { Main } from "./components/Main/Main";
import { CreateTaskForm } from "./components/CreateTaskForm/CreateTaskForm";

import { addTask, deleteTask, updateTask } from "./utils/taskHandlers";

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
    setTasks((prev) => deleteTask(prev, id));
  };

  const handleAddTask = (task) => {
    setTasks((prev) => addTask(prev, task));
  };

  const handleUpdateTask = (id, newStatus) => {
    setTasks((prev) => updateTask(prev, id, newStatus));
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
            label={label}
            status={key}
            tasks={tasks}
            onStatusChange={handleUpdateTask}
            onDelete={handleDeleteTask}
          />
        ))}
        {showModal && (
          <CreateTaskForm
            onAdd={handleAddTask}
            onClose={() => setShowModal(false)}
          />
        )}
      </Main>
    </>
  );
}

export default App;
