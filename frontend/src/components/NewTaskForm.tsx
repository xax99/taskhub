/* eslint-disable react/react-in-jsx-scope */
import { useState } from "react";
import "./NewTaskForm.css";

interface Props {
  onTaskCreated: () => void;
}

export default function NewTaskForm({ onTaskCreated }: Props) {
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const res = await fetch("http://localhost:3001/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, due }),
    });

    if (res.ok) {
      setTitle("");
      setDue("");
      onTaskCreated();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="new-task-form">
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="input"
        required
      />
      <input
        type="datetime-local"
        value={due}
        onChange={(e) => setDue(e.target.value)}
        className="input"
      />
      <button type="submit" className="button">
        Agregar tarea
      </button>
    </form>
  );
}
