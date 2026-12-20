import React, { useContext } from "react";
import { Palette, Check } from "lucide-react";
import { ThemeContext } from "../context/ThemeContext";

const Theme = () => {
  const { activeTheme, setActiveTheme } = useContext(ThemeContext);

  const themeNames = [
    { name: "gryffindor", colour: "#8f2635" },
    { name: "slytherin", colour: "#315b4c" },
    { name: "ravenclaw", colour: "#354d78" },
    { name: "hufflepuff", colour: "#b18a36" },
  ];

  return (
    <div className="rounded-2xl border border-[#eee5e5] bg-[#fffdfb] p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-[#f3e9eb] p-3 text-[#82485a]">
          <Palette size={20} />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#55464c]">colour theme</h3>
          <p className="mt-1 text-xs text-[#a0969a]">
            choose a theme for your workspace.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {themeNames.map((theme) => {
          const isActive = activeTheme === theme.name;

          return (
            <button
              key={theme.name}
              onClick={() => setActiveTheme(theme.name)}
              className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-xs font-medium capitalize transition ${
                isActive
                  ? "border-[#c4aa70] bg-[#faf7f6] text-[#55464c]"
                  : "border-[#eee5e5] text-[#55464c] hover:bg-[#faf7f6]"
              }`}
            >
              <span className="flex items-center gap-2">
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: theme.colour }}
                />
                {theme.name}
              </span>

              {isActive && <Check size={15} />}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Theme;
