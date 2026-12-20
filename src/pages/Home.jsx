import React, { useContext } from "react";
import {
  Sparkles,
  CheckSquare,
  CloudSun,
  BookOpen,
  ArrowUpRight,
  WandSparkles,
  Clock,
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
      colour: "bg-[#f3e9eb] text-[#82485a]",
    },
    {
      title: "Pomodoro",
      description: "Make time for focus, breaks and little wins.",
      icon: Clock,
      path: "/main/pomodoro",
      colour: "bg-[#f8f0e4] text-[#a48752]",
    },
    {
      title: "Book tracker",
      description: "Keep track of the stories you're exploring.",
      icon: BookOpen,
      path: "/main/books",
      colour: "bg-[#eeeaf3] text-[#79658e]",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl bg-[#704653] px-8 py-10 text-[#fff7f3] shadow-sm">
        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-[#c4aa70]/20" />
        <div className="absolute -right-8 -top-16 h-44 w-44 rounded-full border border-[#c4aa70]/20" />

        <div className="relative z-10 max-w-xl space-y-4">
          <div className="flex items-center gap-2 text-sm text-[#d6bd83]">
            <Sparkles size={16} />
            YOUR LITTLE CORNER OF MAGIC
          </div>

          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
            Welcome back, {loggedInUser?.name || "wizard"}.
          </h1>

          <p className="text-sm leading-7 text-[#f0dfe2]/80">
            A fresh day, a fresh start. Make room for the things that matter and
            let a little magic into your routine.
          </p>
        </div>

        <WandSparkles
          size={100}
          strokeWidth={0.8}
          className="absolute bottom-6 right-10 hidden text-[#d6bd83]/30 sm:block"
        />
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#a47b87]">
            EXPLORE YOUR SPACE
          </p>
          <h2 className="mt-1 font-serif text-2xl text-[#393038]">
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
                className="group flex items-start justify-between rounded-2xl border border-[#eee5e5] bg-[#fffdfb] p-5 text-left transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className={`w-fit rounded-xl p-3 ${item.colour}`}>
                    <Icon size={21} />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-semibold text-[#393038]">
                      {item.title}
                    </h3>
                    <p className="max-w-[220px] text-sm leading-6 text-[#8b7f84]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-[#b5a9ad] transition group-hover:text-[#82485a]"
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
