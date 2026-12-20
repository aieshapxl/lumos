import React, { useEffect, useState } from "react";
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Coffee,
  BookOpen,
  Sparkles,
  Clock3,
  CheckCircle2,
} from "lucide-react";

const Pomodoro = () => {
  const modes = [
    { name: "focus", duration: 25, icon: BookOpen },
    { name: "short break", duration: 5, icon: Coffee },
    { name: "long break", duration: 15, icon: Coffee },
  ];

  const [activeMode, setActiveMode] = useState("focus");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const [stats, setStats] = useState(() => {
    try {
      const savedStats = JSON.parse(
        localStorage.getItem("lumos-pomodoro-stats"),
      );

      if (savedStats?.date === new Date().toDateString()) {
        return savedStats;
      }
    } catch (error) {
      console.error("unable to load pomodoro stats:", error);
    }

    return {
      date: new Date().toDateString(),
      completedSessions: 0,
      focusMinutes: 0,
    };
  });

  const activeDuration =
    modes.find((mode) => mode.name === activeMode).duration * 60;

  const progress = ((activeDuration - timeLeft) / activeDuration) * 100;

  const minutes = Math.floor(timeLeft / 60)
    .toString()
    .padStart(2, "0");

  const seconds = (timeLeft % 60).toString().padStart(2, "0");

  const todayGoal = 4;

  useEffect(() => {
    localStorage.setItem("lumos-pomodoro-stats", JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRunning(false);

          if (activeMode === "focus") {
            setStats((prevStats) => ({
              ...prevStats,
              completedSessions: prevStats.completedSessions + 1,
              focusMinutes: prevStats.focusMinutes + 25,
            }));
          }

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, activeMode]);

  const handleModeChange = (mode) => {
    setActiveMode(mode.name);
    setTimeLeft(mode.duration * 60);
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(activeDuration);
  };

  const handleStartPause = () => {
    if (timeLeft === 0) {
      setTimeLeft(activeDuration);
    }

    setIsRunning((prev) => !prev);
  };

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
        <section className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] px-6 py-12 shadow-sm">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {modes.map((mode) => {
              const Icon = mode.icon;
              const active = activeMode === mode.name;

              return (
                <button
                  key={mode.name}
                  onClick={() => handleModeChange(mode)}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium capitalize transition ${
                    active
                      ? "border-[var(--primary)] bg-[var(--primary)] text-white shadow-md"
                      : "border-[var(--border)] bg-[var(--background)] text-[var(--muted)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                  }`}
                >
                  <Icon size={15} />
                  {mode.name}
                </button>
              );
            })}
          </div>

          <div className="relative flex h-72 w-72 items-center justify-center">
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 288 288">
              <circle
                cx="144"
                cy="144"
                r="130"
                fill="none"
                stroke="var(--soft)"
                strokeWidth="7"
              />

              <circle
                cx="144"
                cy="144"
                r="130"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={816.8}
                strokeDashoffset={816.8 - (progress / 100) * 816.8}
                className="transition-all duration-500"
              />
            </svg>

            <div className="relative flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-2xl bg-[var(--soft)] p-3 text-[var(--softText)]">
                {activeMode === "focus" ? (
                  <BookOpen size={23} />
                ) : (
                  <Coffee size={23} />
                )}
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
                {activeMode}
              </p>

              <h2 className="mt-2 text-6xl font-semibold tracking-tight text-[var(--text)]">
                {minutes}:{seconds}
              </h2>

              <p className="mt-3 text-xs text-[var(--muted)]">
                {isRunning
                  ? "you're doing brilliantly."
                  : timeLeft === 0
                    ? "session completed!"
                    : "ready when you are"}
              </p>
            </div>
          </div>

          <div className="relative mt-10 flex items-center gap-4">
            <button
              onClick={handleReset}
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-[var(--muted)] transition hover:bg-[var(--soft)] hover:text-[var(--primary)]"
            >
              <RotateCcw size={19} />
            </button>

            <button
              onClick={handleStartPause}
              className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-9 py-3.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[var(--secondary)]"
            >
              {isRunning ? (
                <>
                  <Pause size={17} />
                  pause
                </>
              ) : (
                <>
                  <Play size={17} fill="currentColor" />
                  {timeLeft === 0 ? "start again" : "start focus"}
                </>
              )}
            </button>

            <button
              onClick={() => setIsRunning(false)}
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-[var(--muted)] transition hover:bg-[var(--soft)] hover:text-[var(--primary)]"
            >
              <Pause size={19} />
            </button>
          </div>

          <p className="relative mt-7 text-[10px] tracking-wide text-[var(--muted)]">
            one thing at a time. you've got this.
          </p>
        </section>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <div className="mb-6 flex items-center gap-2 text-[var(--primary)]">
              <Sparkles size={18} />
              <h3 className="text-sm font-semibold text-[var(--text)]">
                your progress
              </h3>
            </div>

            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[var(--muted)]">
                    completed sessions
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-[var(--text)]">
                    {stats.completedSessions.toString().padStart(2, "0")}
                  </p>
                </div>

                <div className="rounded-xl bg-[var(--soft)] p-3 text-[var(--softText)]">
                  <CheckCircle2 size={19} />
                </div>
              </div>

              <div className="h-px bg-[var(--border)]" />

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[var(--muted)]">
                    focus time today
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-[var(--text)]">
                    {stats.focusMinutes} min
                  </p>
                </div>

                <div className="rounded-xl bg-[var(--soft)] p-3 text-[var(--softText)]">
                  <Clock3 size={19} />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--soft)] p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--card)] text-[var(--softText)]">
              <Coffee size={21} />
            </div>

            <h3 className="text-sm font-semibold text-[var(--text)]">
              remember to breathe.
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
              take a little break between sessions. your mind deserves a moment
              to recharge, too.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              today's goal
            </p>

            <div className="mt-3 flex items-end justify-between">
              <span className="text-2xl font-semibold text-[var(--text)]">
                {stats.completedSessions} / {todayGoal}
              </span>

              <span className="text-xs text-[var(--muted)]">sessions</span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--soft)]">
              <div
                className="h-full rounded-full bg-[var(--primary)] transition-all duration-500"
                style={{
                  width: `${Math.min(
                    (stats.completedSessions / todayGoal) * 100,
                    100,
                  )}%`,
                }}
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Pomodoro;
