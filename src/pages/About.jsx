import React from "react";
import {
  WandSparkles,
  Sparkles,
  Heart,
  BookOpen,
  CheckSquare,
  CloudSun,
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: CheckSquare,
      title: "task manager",
      description:
        "organise your day, keep track of tasks and stay productive.",
    },
    {
      icon: CloudSun,
      title: "weather",
      description: "keep an eye on the weather before planning your day.",
    },
    {
      icon: BookOpen,
      title: "book tracker",
      description: "keep track of your reading journey, one book at a time.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-12 py-6">
      <section className="relative overflow-hidden rounded-3xl bg-[var(--secondary)] px-8 py-16 text-center shadow-sm sm:px-16">
        <Sparkles
          className="absolute left-12 top-10 text-[var(--accent)]"
          size={22}
        />
        <Sparkles
          className="absolute bottom-10 right-14 text-[var(--accent)]"
          size={17}
        />

        <div className="mb-5 flex justify-center">
          <div className="rounded-2xl bg-white/10 p-4 text-[var(--accent)]">
            <WandSparkles size={32} />
          </div>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
          a little space for a little magic
        </p>

        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          about lumos<span className="text-[var(--accent)]">.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
          your personal space to organise, explore and make the most of every
          day. a little productivity, a little creativity, and a touch of magic.
        </p>
      </section>

      <section className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
          the idea behind it
        </p>

        <h2 className="text-2xl font-semibold text-[var(--text)]">
          more than just a productivity app.
        </h2>

        <p className="mt-4 text-sm leading-8 text-[var(--muted)]">
          lumos was created to bring everyday essentials together in one
          comfortable space. whether you're managing tasks, checking the weather
          or keeping track of your favourite books, everything you need is just
          a little click away.
        </p>
      </section>

      <section>
        <div className="mb-7 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
            what you can do
          </p>
          <h2 className="text-2xl font-semibold text-[var(--text)]">
            your everyday essentials.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 inline-flex rounded-xl bg-[var(--soft)] p-3 text-[var(--softText)]">
                  <Icon size={21} />
                </div>

                <h3 className="mb-2 font-semibold text-[var(--text)]">
                  {feature.title}
                </h3>

                <p className="text-sm leading-6 text-[var(--muted)]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-9 text-center">
        <Heart size={22} className="mx-auto mb-4 text-[var(--primary)]" />

        <h2 className="text-xl font-semibold text-[var(--secondary)]">
          find your magic, every day.
        </h2>

        <p className="mt-2 text-sm text-[var(--muted)]">
          made with a little magic and a lot of love.
        </p>
      </section>
    </div>
  );
};

export default About;
