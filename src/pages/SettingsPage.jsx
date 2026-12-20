import React from "react";
import {
  Settings,
  Palette,
  Moon,
  Sun,
  Info,
  ChevronRight,
  WandSparkles,
} from "lucide-react";
import { useNavigate } from "react-router";

const SettingsPage = () => {
  const navigate = useNavigate()

  const sections = [
    {
      icon: Palette,
      title: "appearance",
      description: "customise how lumos looks.",
    },
    {
      icon: Moon,
      title: "theme",
      description: "switch between light and dark mode.",
    },
    {
      icon: Info,
      title: "about lumos",
      description: "learn more about the application.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8 py-6">
      <div>
        <div className="mb-2 flex items-center gap-2 text-[#a47b87]">
          <Settings size={17} />
          <span className="text-xs font-semibold uppercase tracking-[0.25em]">
            preferences
          </span>
        </div>

        <h1 className="text-3xl font-semibold text-[#393038]">
          settings<span className="text-[#c4aa70]">.</span>
        </h1>

        <p className="mt-2 text-sm text-[#a0969a]">
          make your space feel a little more like you.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-[#55464c]">appearance</h2>

        <div className="rounded-2xl border border-[#eee5e5] bg-[#fffdfb] p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#f3e9eb] p-3 text-[#82485a]">
              <Palette size={20} />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#55464c]">
                colour theme
              </h3>
              <p className="mt-1 text-xs text-[#a0969a]">
                choose a theme for your workspace.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { name: "gryffindor", colour: "#82485a" },
              { name: "slytherin", colour: "#496b5a" },
              { name: "ravenclaw", colour: "#536b91" },
              { name: "hufflepuff", colour: "#b69a52" },
            ].map((theme) => (
              <button
                key={theme.name}
                className="flex items-center gap-2 rounded-xl border border-[#eee5e5] p-3 text-xs font-medium text-[#55464c] transition hover:border-[#c4aa70] hover:bg-[#faf7f6]"
              >
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: theme.colour }}
                />
                {theme.name}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#eee5e5] bg-[#fffdfb] p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#f3e9eb] p-3 text-[#82485a]">
              <Moon size={20} />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold text-[#55464c]">
                dark mode
              </h3>
              <p className="mt-1 text-xs text-[#a0969a]">
                switch to a darker appearance.
              </p>
            </div>

            <button
              type="button"
              className="relative h-6 w-11 rounded-full bg-[#d9c8cc] transition"
              aria-label="toggle dark mode"
            >
              <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm" />
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-[#55464c]">
          app information
        </h2>

        <div className="rounded-2xl border border-[#eee5e5] bg-[#fffdfb] p-3">
          <button
            onClick={() => navigate("/main/about")}
            className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-[#faf7f6]"
          >
            <div className="rounded-xl bg-[#f3e9eb] p-3 text-[#82485a]">
              <WandSparkles size={20} />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold text-[#55464c]">
                about lumos
              </h3>
              <p className="mt-1 text-xs text-[#a0969a]">
                a little space for a little magic.
              </p>
            </div>

            <ChevronRight size={18} className="text-[#b5a9ad]" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default SettingsPage;
