import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import TaskCards from "../components/TaskCards";
import { TaskContext } from "../context/TaskContext";
import { CalendarDays, Clock3 } from "lucide-react";

const Tasks = () => {
  const { tasks, addTask } = useContext(TaskContext);
  const { register, handleSubmit, reset } = useForm();

  const taskFormSubmit = (data) => {
    addTask(data);
    reset();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text)]">
          your tasks
        </h1>
        <p className="text-sm text-[var(--muted)]">
          a little progress every day.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(taskFormSubmit)}
        className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_4px_20px_rgba(100,60,70,0.04)]"
      >
        <div>
          <h2 className="text-lg font-semibold text-[var(--text)]">
            create a task
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            break your day into little accomplishments.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">
              task title
            </label>

            <input
              {...register("title", {
                required: "task title is required",
              })}
              type="text"
              placeholder="what needs to be done?"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">
              description
              <span className="ml-1 font-normal text-[var(--muted)]">
                (optional)
              </span>
            </label>

            <textarea
              placeholder="add a few details about your task..."
              {...register("description")}
              rows={3}
              className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text)]">
                deadline
              </label>

              <div className="relative">
                <CalendarDays
                  size={17}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--primary)]"
                />

                <input
                  type="date"
                  {...register("dueDate")}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pl-10 pr-2 text-xs text-[var(--text)] outline-none transition hover:border-[var(--primary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text)]">
                time
              </label>

              <div className="relative">
                <Clock3
                  size={17}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--primary)]"
                />

                <input
                  type="time"
                  {...register("dueTime")}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pl-10 pr-2 text-xs text-[var(--text)] outline-none transition hover:border-[var(--primary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end border-t border-[var(--border)] pt-4">
          <button
            type="submit"
            className="rounded-xl bg-[var(--primary)] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[var(--secondary)] active:scale-[0.98]"
          >
            + add task
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {tasks.length === 0 ? (
          <p className="py-8 text-center text-sm text-[var(--muted)]">
            no tasks yet. add something to get started!
          </p>
        ) : (
          <TaskCards />
        )}
      </div>
    </div>
  );
};

export default Tasks;
