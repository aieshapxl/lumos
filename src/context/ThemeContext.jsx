import React, { createContext, useEffect, useState } from "react";
import { themes } from "../config/theme";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [activeTheme, setActiveTheme] = useState(() => {
    return localStorage.getItem("lumosTheme") || "gryffindor";
  });

  const [mode, setMode] = useState(() => {
    return localStorage.getItem("mode") || "light";
  });

  useEffect(() => {
    const selectedTheme = themes[activeTheme] || themes.gryffindor;

    Object.entries(selectedTheme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value);
    });

    if (mode === "dark") {
      const darkColours = {
        background: "#17191d",
        card: "#22252b",
        text: "#f1f0ed",
        muted: "#a4a5aa",
        border: "#343840",
        soft: "#2c3038",
      };

      Object.entries(darkColours).forEach(([key, value]) => {
        document.documentElement.style.setProperty(`--${key}`, value);
      });
    }

    document.documentElement.setAttribute("data-mode", mode);

    localStorage.setItem("lumosTheme", activeTheme);
    localStorage.setItem("mode", mode);
  }, [activeTheme, mode]);

  return (
    <ThemeContext.Provider
      value={{ activeTheme, setActiveTheme, mode, setMode }}
    >
      {children}
    </ThemeContext.Provider>
  );
};