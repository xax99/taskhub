/* eslint-disable react/react-in-jsx-scope */
import type { Task } from "../types/task";
import "./TaskItem.css"; // importamos el CSS

interface Props {
  task: Task;
}

export default function TaskItem({ task }: Props) {
  return (
    <li className="task-item">
      <div className="task-title">{task.title}</div>
      {task.due && (
        <div className="task-due">
          Vence: {new Date(task.due).toLocaleDateString()} a las{" "}
          {new Date(task.due).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      )}
    </li>
  );
}
