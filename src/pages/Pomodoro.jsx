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
        <div className="mb-2 flex items-center gap-2 text-[var(--primary)]">
          <Timer size={17} />
          <span className="text-xs font-semibold uppercase tracking-[0.25em]">
            stay focused
          </span>
        </div>

        <h1 className="text-3xl font-semibold text-[var(--text)]">
          pomodoro<span className="text-[var(--accent)]">.</span>
        </h1>

        <p className="mt-2 text-sm text-[var(--muted)]">
          small steps, focused moments, meaningful progress.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <section className="flex flex-col items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--card)] px-6 py-12 shadow-sm">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {modes.map((mode) => {
              const Icon = mode.icon;

              return (
                <button
                  key={mode.name}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition ${
                    mode.name === "focus"
                      ? "bg-[var(--primary)] text-white shadow-sm"
                      : "bg-[var(--background)] text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--secondary)]"
                  }`}
                >
                  <Icon size={15} />
                  {mode.name}
                </button>
              );
            })}
          </div>

          <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-[8px] border-[var(--soft)]">
            <div className="absolute inset-0 rotate-45 rounded-full border-[8px] border-[var(--primary)] border-b-transparent border-r-transparent" />

            <div className="text-center">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--primary)]">
                focus time
              </p>

              <h2 className="text-6xl font-semibold tracking-tight text-[var(--secondary)]">
                25:00
              </h2>

              <p className="mt-3 text-xs text-[var(--muted)]">
                ready when you are
              </p>
            </div>
          </div>

          <div className="mt-9 flex items-center gap-4">
            <button className="rounded-xl border border-[var(--border)] p-3 text-[var(--muted)] transition hover:bg-[var(--soft)] hover:text-[var(--secondary)]">
              <RotateCcw size={19} />
            </button>

            <button className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--secondary)]">
              <Play size={17} fill="currentColor" />
              start focus
            </button>

            <button className="rounded-xl border border-[var(--border)] p-3 text-[var(--muted)] transition hover:bg-[var(--soft)] hover:text-[var(--secondary)]">
              <Pause size={19} />
            </button>
          </div>
        </section>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <div className="mb-5 flex items-center gap-2 text-[var(--primary)]">
              <Sparkles size={18} />
              <h3 className="text-sm font-semibold text-[var(--text)]">
                your progress
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-[var(--muted)]">
                  completed sessions
                </p>
                <p className="mt-1 text-2xl font-semibold text-[var(--secondary)]">
                  0
                </p>
              </div>

              <div className="h-px bg-[var(--border)]" />

              <div>
                <p className="text-xs text-[var(--muted)]">focus time today</p>
                <p className="mt-1 text-2xl font-semibold text-[var(--secondary)]">
                  0 min
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--soft)] p-6">
            <Coffee size={21} className="mb-4 text-[var(--softText)]" />

            <h3 className="text-sm font-semibold text-[var(--secondary)]">
              remember to breathe.
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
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
