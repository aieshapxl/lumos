import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import TaskCards from '../components/TaskCards'
import { TaskContext } from '../context/TaskContext'
import { CalendarDays, Clock3 } from 'lucide-react'

const Tasks = () => {

  const { tasks, setTasks, addTask } = useContext(TaskContext);
  const { register, handleSubmit, reset} = useForm()

  const taskFormSubmit = (data) => {
    addTask(data);
    reset();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#493b3e]">Your tasks</h1>
        <p className="text-sm text-gray-400">A little progress every day.</p>
      </div>

      <form
        onSubmit={handleSubmit(taskFormSubmit)}
        className="space-y-5 rounded-2xl border border-[#eadfe0] bg-white p-6 shadow-[0_4px_20px_rgba(100,60,70,0.04)]"
      >
        <div>
          <h2 className="text-lg font-semibold text-[#493b3e]">
            create a task
          </h2>
          <p className="mt-1 text-sm text-[#a18e91]">
            break your day into little accomplishments.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#665257]">
              task title
            </label>

            <input
              {...register("title", {
                required: "task title is required",
              })}
              type="text"
              placeholder="what needs to be done?"
              className="w-full rounded-xl border border-[#eee3e4] bg-[#fdfafa] px-4 py-3 text-sm text-[#493b3e] outline-none transition placeholder:text-[#c2b3b5] focus:border-[#b77b8b] focus:ring-2 focus:ring-[#b77b8b]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#665257]">
              description
              <span className="ml-1 font-normal text-[#b9a9ab]">
                (optional)
              </span>
            </label>

            <textarea
              placeholder="add a few details about your task..."
              {...register("description")}
              rows={3}
              className="w-full resize-none rounded-xl border border-[#eee3e4] bg-[#fdfafa] px-4 py-3 text-sm text-[#493b3e] outline-none transition placeholder:text-[#c2b3b5] focus:border-[#b77b8b] focus:ring-2 focus:ring-[#b77b8b]/10"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#665257]">
                deadline
              </label>

              <div className="relative">
                <CalendarDays
                  size={17}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#a77b88]"
                />

                <input
                  type="date"
                  {...register("dueDate")}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full rounded-xl border border-[#eadfe0] bg-[#fdfafa] py-3 pl-10 pr-2 text-xs text-[#493b3e] outline-none transition hover:border-[#d9bdc4] focus:border-[#b77b8b] focus:bg-white focus:ring-2 focus:ring-[#b77b8b]/10 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#665257]">
                time
              </label>

              <div className="relative">
                <Clock3
                  size={17}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#a77b88]"
                />

                <input
                  type="time"
                  {...register("dueTime")}
                  className="w-full rounded-xl border border-[#eadfe0] bg-[#fdfafa] py-3 pl-10 pr-2 text-xs text-[#493b3e] outline-none transition hover:border-[#d9bdc4] focus:border-[#b77b8b] focus:bg-white focus:ring-2 focus:ring-[#b77b8b]/10 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end border-t border-[#f2eaea] pt-4">
          <button
            type="submit"
            className="rounded-xl bg-[#82485a] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#693849] active:scale-[0.98]"
          >
            + add task
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {tasks.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-400">
            No tasks yet. Add something to get started!
          </p>
        ) : (
          <TaskCards />
        )}
      </div>
    </div>
  );
}

export default Tasks