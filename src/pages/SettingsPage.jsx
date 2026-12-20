import React, { useContext } from "react";
import { Settings, Moon, ChevronRight, WandSparkles } from "lucide-react";
import { useNavigate } from "react-router";
import Theme from "../components/Theme";
import { ThemeContext } from "../context/ThemeContext";

const SettingsPage = () => {
  const navigate = useNavigate();
  const {mode, setMode} = useContext(ThemeContext)

  return (
    <div className="mx-auto max-w-4xl space-y-8 py-6">
      <div>
        <div className="mb-2 flex items-center gap-2 text-[var(--primary)]">
          <Settings size={17} />
          <span className="text-xs font-semibold uppercase tracking-[0.25em]">
            preferences
          </span>
        </div>

        <h1 className="text-3xl font-semibold text-[var(--text)]">
          settings<span className="text-[var(--accent)]">.</span>
        </h1>

        <p className="mt-2 text-sm text-[var(--muted)]">
          make your space feel a little more like you.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">appearance</h2>

        <Theme />

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--soft)] p-3 text-[var(--softText)]">
              <Moon size={20} />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold text-[var(--text)]">
                dark mode
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)]">
                switch to a darker appearance.
              </p>
            </div>

            <button
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
              type="button"
              className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${
                mode === "dark" ? "bg-[var(--primary)]" : "bg-[var(--border)]"
              }`}
              aria-label="toggle dark mode"
              aria-pressed={mode === "dark"}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-300 ${
                  mode === "dark" ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">
          app information
        </h2>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3">
          <button
            onClick={() => navigate("/main/about")}
            className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-[var(--soft)]"
          >
            <div className="rounded-xl bg-[var(--soft)] p-3 text-[var(--softText)]">
              <WandSparkles size={20} />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold text-[var(--text)]">
                about lumos
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)]">
                a little space for a little magic.
              </p>
            </div>

            <ChevronRight size={18} className="text-[var(--muted)]" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default SettingsPage;
