import { createContext, useEffect, useState } from "react";

export const TaskContext = createContext()

export const TaskProvider = ({ children }) => {
  // localStorage.removeItem("tasks");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = (data) => {
    const newTask = {
      id: crypto.randomUUID(),
      ...data,
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <TaskContext.Provider value={{tasks, setTasks, toggleTask, addTask, deleteTask}}>{children}</TaskContext.Provider>
  )
}