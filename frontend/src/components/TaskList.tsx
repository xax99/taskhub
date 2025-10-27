/* eslint-disable react/react-in-jsx-scope */
import type { Task } from "../types/task";
import TaskItem from "./TaskItem";
import "./TaskList.css"; // <-- importamos el CSS

interface Props {
  tasks: Task[];
}

export default function TaskList({ tasks }: Props) {
  if (tasks.length === 0) {
    return <p>No hay tareas aún.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <TaskItem key={t.title} task={t} />
      ))}
    </ul>
  );
}
