/* eslint-disable react/react-in-jsx-scope */
import { useEffect, useState } from "react";
import type { Task } from "./types/task";
import TaskList from "./components/TaskList";
import NewTaskForm from "./components/NewTaskForm";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [query, setQuery] = useState("");

  const fetchTasks = async (q?: string) => {
    try {
      const res = await fetch(
        `http://localhost:3001/api/tasks${q ? `?q=${q}` : ""}`
      );
      const json = await res.json();
      setTasks(json.data || []);
    } catch (err) {
      console.error("Error al obtener tareas:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">Task Hub</h1>

      <NewTaskForm onTaskCreated={fetchTasks} />

      <input
        type="text"
        placeholder="Buscar..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          fetchTasks(e.target.value);
        }}
        className="border p-2 w-full mb-3"
      />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
