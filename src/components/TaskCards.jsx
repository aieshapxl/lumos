import React, { useContext } from "react";
import { CalendarDays, Trash2, CircleCheck, Clock3 } from "lucide-react";
import { TaskContext } from "../context/TaskContext";
// import {format} from 'date-fns'

const TaskCards = () => {
  const { tasks, toggleTask, deleteTask } = useContext(TaskContext);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="flex min-h-[230px] flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-[0_4px_20px_rgba(100,60,70,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(100,60,70,0.08)]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[var(--soft)] px-3 py-1 text-[11px] font-semibold capitalize tracking-wide text-[var(--softText)]">
                {task.priority || "normal"} priority
              </span>

              <button
                onClick={() => deleteTask(task.id)}
                className="rounded-lg p-1.5 text-[var(--muted)] transition hover:bg-[var(--soft)] hover:text-[var(--primary)]"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <h3
              className={`mt-5 text-lg font-semibold capitalize ${
                task.completed
                  ? "text-[var(--muted)] line-through"
                  : "text-[var(--text)]"
              }`}
            >
              {task.title}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
              {task.description || "no description added."}
            </p>
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl bg-[var(--background)] px-3 py-3">
              <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                <CalendarDays size={14} />
                <span>{task.dueDate || "no deadline"}</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                <Clock3 size={14} />
                <span>{task.dueTime || "no time"}</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    task.completed
                      ? "bg-[var(--accent)]"
                      : "bg-[var(--primary)]"
                  }`}
                />
                {task.completed ? "completed" : "in progress"}
              </div>

              <button
                onClick={() => toggleTask(task.id)}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
                  task.completed
                    ? "bg-[var(--background)] text-[var(--muted)] hover:bg-[var(--soft)]"
                    : "bg-[var(--primary)] text-white hover:bg-[var(--secondary)]"
                }`}
              >
                {task.completed ? "undo" : "complete"}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskCards;
