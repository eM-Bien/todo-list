export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function addTask(tasks, task) {
  return [...tasks, task];
}

export function updateTask(tasks, id, newStatus) {
  return tasks.map((task) =>
    task.id === id ? { ...task, status: newStatus } : task
  );
}
