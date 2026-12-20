import React, { useContext } from "react";
import {
  Sparkles,
  CheckSquare,
  BookOpen,
  ArrowUpRight,
  WandSparkles,
  Clock,
  Crown,
} from "lucide-react";
import { Auth } from "../context/AuthContext";
import { useNavigate } from "react-router";

const Home = () => {
  const { loggedInUser } = useContext(Auth);
  const navigate = useNavigate();

  const features = [
    {
      title: "Your tasks",
      description: "Keep your day organised, one task at a time.",
      icon: CheckSquare,
      path: "/main/tasks",
    },
    {
      title: "Pomodoro",
      description: "Make time for focus, breaks and little wins.",
      icon: Clock,
      path: "/main/pomodoro",
    },
    {
      title: "Sorting Hat",
      description: "Discover which Hogwarts house truly calls to you.",
      icon: Crown,
      path: "/main/sorting-hat",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl bg-[var(--secondary)] px-8 py-10 text-white shadow-sm">
        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-[var(--accent)]/20" />
        <div className="absolute -right-8 -top-16 h-44 w-44 rounded-full border border-[var(--accent)]/20" />

        <div className="relative z-10 max-w-xl space-y-4">
          <div className="flex items-center gap-2 text-sm text-[var(--accent)]">
            <Sparkles size={16} />
            YOUR LITTLE CORNER OF MAGIC
          </div>

          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
            Welcome back, {loggedInUser?.firstName || "wizard"}.
          </h1>

          <p className="text-sm leading-7 text-white/80">
            A fresh day, a fresh start. Make room for the things that matter and
            let a little magic into your routine.
          </p>
        </div>

        <WandSparkles
          size={100}
          strokeWidth={0.8}
          className="absolute bottom-6 right-10 hidden text-[var(--accent)]/30 sm:block"
        />
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--primary)]">
            EXPLORE YOUR SPACE
          </p>
          <h2 className="mt-1 font-serif text-2xl text-[var(--text)]">
            Where would you like to go?
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                onClick={() => navigate(item.path)}
                className="group flex items-start justify-between rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 text-left transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="w-fit rounded-xl bg-[var(--soft)] p-3 text-[var(--softText)]">
                    <Icon size={21} />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-semibold text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="max-w-[220px] text-sm leading-6 text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-[var(--muted)] transition group-hover:text-[var(--primary)]"
                />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
