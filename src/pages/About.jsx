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
      <section className="relative overflow-hidden rounded-3xl bg-[#704653] px-8 py-16 text-center shadow-sm sm:px-16">
        <Sparkles
          className="absolute left-12 top-10 text-[#c4aa70]"
          size={22}
        />
        <Sparkles
          className="absolute bottom-10 right-14 text-[#c4aa70]"
          size={17}
        />

        <div className="mb-5 flex justify-center">
          <div className="rounded-2xl bg-white/10 p-4 text-[#e5c991]">
            <WandSparkles size={32} />
          </div>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#e5c991]">
          a little space for a little magic
        </p>

        <h1 className="text-4xl font-semibold tracking-tight text-[#fffdfb] sm:text-5xl">
          about lumos<span className="text-[#e5c991]">.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#f0dfe2] sm:text-base">
          your personal space to organise, explore and make the most of every
          day. a little productivity, a little creativity, and a touch of magic.
        </p>
      </section>

      <section className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b87]">
          the idea behind it
        </p>

        <h2 className="text-2xl font-semibold text-[#393038]">
          more than just a productivity app.
        </h2>

        <p className="mt-4 text-sm leading-8 text-[#8b7f84]">
          lumos was created to bring everyday essentials together in one
          comfortable space. whether you're managing tasks, checking the weather
          or keeping track of your favourite books, everything you need is just
          a little click away.
        </p>
      </section>

      <section>
        <div className="mb-7 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b87]">
            what you can do
          </p>
          <h2 className="text-2xl font-semibold text-[#393038]">
            your everyday essentials.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-[#eee5e5] bg-[#fffdfb] p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 inline-flex rounded-xl bg-[#f3e9eb] p-3 text-[#82485a]">
                  <Icon size={21} />
                </div>

                <h3 className="mb-2 font-semibold text-[#55464c]">
                  {feature.title}
                </h3>

                <p className="text-sm leading-6 text-[#a0969a]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-[#eee5e5] bg-[#fffdfb] px-6 py-9 text-center">
        <Heart size={22} className="mx-auto mb-4 text-[#b77c8e]" />

        <h2 className="text-xl font-semibold text-[#704653]">
          find your magic, every day.
        </h2>

        <p className="mt-2 text-sm text-[#a0969a]">
          made with a little magic and a lot of love.
        </p>
      </section>
    </div>
  );
};

export default About;
