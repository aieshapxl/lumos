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
          className="flex min-h-[230px] flex-col justify-between rounded-2xl border border-[#eadfe0] bg-white p-5 shadow-[0_4px_20px_rgba(100,60,70,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(100,60,70,0.08)]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#f7ebee] px-3 py-1 text-[11px] font-semibold capitalize tracking-wide text-[#82485a]">
                {task.priority || "normal"} priority
              </span>

              <button
                onClick={() => deleteTask(task.id)}
                className="rounded-lg p-1.5 text-[#c4adaf] transition hover:bg-[#fff1f2] hover:text-red-400"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <h3
              className={`mt-5 text-lg font-semibold capitalize ${
                task.completed
                  ? "text-[#b9aaad] line-through"
                  : "text-[#493b3e]"
              }`}
            >
              {task.title}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#a18e91]">
              {task.description || "No description added."}
            </p>
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl bg-[#fcf8f8] px-3 py-3">
              <div className="flex items-center gap-1.5 text-xs text-[#927f83]">
                <CalendarDays size={14} />
                <span>{task.dueDate || "No deadline"}</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#927f83]">
                <Clock3 size={14} />
                <span>{task.dueTime || "No time"}</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#f2eaea] pt-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#927f83]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    task.completed ? "bg-[#a5b59b]" : "bg-[#d5a0ae]"
                  }`}
                />
                {task.completed ? "completed" : "in progress"}
              </div>

              <button
                onClick={() => toggleTask(task.id)}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
                  task.completed
                    ? "bg-[#f3efef] text-[#927f83] hover:bg-[#eee6e7]"
                    : "bg-[#82485a] text-white hover:bg-[#693849]"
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
