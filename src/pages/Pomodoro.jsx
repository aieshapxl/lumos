import React from "react";
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Coffee,
  BookOpen,
  Sparkles,
} from "lucide-react";

const Pomodoro = () => {
  const modes = [
    { name: "focus", duration: "25 min", icon: BookOpen },
    { name: "short break", duration: "5 min", icon: Coffee },
    { name: "long break", duration: "15 min", icon: Coffee },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 py-6">
      <div>
        <div className="mb-2 flex items-center gap-2 text-[#a47b87]">
          <Timer size={17} />
          <span className="text-xs font-semibold uppercase tracking-[0.25em]">
            stay focused
          </span>
        </div>

        <h1 className="text-3xl font-semibold text-[#393038]">
          pomodoro<span className="text-[#c4aa70]">.</span>
        </h1>

        <p className="mt-2 text-sm text-[#a0969a]">
          small steps, focused moments, meaningful progress.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <section className="flex flex-col items-center justify-center rounded-3xl border border-[#eee5e5] bg-[#fffdfb] px-6 py-12 shadow-sm">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {modes.map((mode) => {
              const Icon = mode.icon;

              return (
                <button
                  key={mode.name}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition ${
                    mode.name === "focus"
                      ? "bg-[#704653] text-white shadow-sm"
                      : "bg-[#faf5f4] text-[#8b7f84] hover:bg-[#f3e9eb] hover:text-[#704653]"
                  }`}
                >
                  <Icon size={15} />
                  {mode.name}
                </button>
              );
            })}
          </div>

          <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-[8px] border-[#f3e9eb]">
            <div className="absolute inset-0 rounded-full border-[8px] border-[#82485a] border-b-transparent border-r-transparent rotate-45" />

            <div className="text-center">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-[#a47b87]">
                focus time
              </p>

              <h2 className="text-6xl font-semibold tracking-tight text-[#704653]">
                25:00
              </h2>

              <p className="mt-3 text-xs text-[#a0969a]">ready when you are</p>
            </div>
          </div>

          <div className="mt-9 flex items-center gap-4">
            <button className="rounded-xl border border-[#eee5e5] p-3 text-[#8b7f84] transition hover:bg-[#faf5f4] hover:text-[#704653]">
              <RotateCcw size={19} />
            </button>

            <button className="flex items-center gap-2 rounded-xl bg-[#82485a] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#704653]">
              <Play size={17} fill="currentColor" />
              start focus
            </button>

            <button className="rounded-xl border border-[#eee5e5] p-3 text-[#8b7f84] transition hover:bg-[#faf5f4] hover:text-[#704653]">
              <Pause size={19} />
            </button>
          </div>
        </section>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-[#eee5e5] bg-[#fffdfb] p-6">
            <div className="mb-5 flex items-center gap-2 text-[#82485a]">
              <Sparkles size={18} />
              <h3 className="text-sm font-semibold text-[#55464c]">
                your progress
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-[#a0969a]">completed sessions</p>
                <p className="mt-1 text-2xl font-semibold text-[#704653]">0</p>
              </div>

              <div className="h-px bg-[#eee5e5]" />

              <div>
                <p className="text-xs text-[#a0969a]">focus time today</p>
                <p className="mt-1 text-2xl font-semibold text-[#704653]">
                  0 min
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#f3e9eb] p-6">
            <Coffee size={21} className="mb-4 text-[#82485a]" />

            <h3 className="text-sm font-semibold text-[#704653]">
              remember to breathe.
            </h3>

            <p className="mt-2 text-xs leading-6 text-[#8b7f84]">
              take a little break between sessions. your mind deserves a moment
              to recharge, too.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Pomodoro;
