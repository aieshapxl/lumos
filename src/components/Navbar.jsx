import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import {
  WandSparkles,
  House,
  CheckSquare,
  CloudSun,
  LogOut,
  Settings,
  Crown,
  Menu,
  X,
  BookOpen,
} from "lucide-react";
import { Auth } from "../context/AuthContext";

const Navbar = () => {
  const { setLoggedInUser } = useContext(Auth);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    navigate("/");
  };

  const navItems = [
    { name: "Home", path: "/main", icon: House },
    { name: "My Tasks", path: "/main/tasks", icon: CheckSquare },
    { name: "Forecast", path: "/main/weather", icon: CloudSun },
    { name: "Book Tracker", path: "/main/books", icon: BookOpen },
    // { name: "Sorting Hat", path: "/main/sorting-hat", icon: Crown },
  ];

  return (
    <nav className="relative z-50 border-b border-(--border) bg-(--card) px-5 py-4 sm:px-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-(--secondary)">
          <WandSparkles size={23} className="text-[var(--primary)]" />
          lumos<span className="text-[var(--accent)]">.</span>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/main"}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-[var(--soft)] text-[var(--softText)]"
                      : "text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--secondary)]"
                  }`
                }
              >
                <Icon size={17} />
                {item.name}
              </NavLink>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => navigate("/main/settings")}
            title="settings"
            className="rounded-lg p-2.5 text-[var(--muted)] transition hover:bg-[var(--soft)] hover:text-[var(--secondary)]"
          >
            <Settings size={19} />
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:border-red-700 hover:bg-red-700 hover:text-white"
          >
            <LogOut size={16} />
            logout
          </button>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg p-2 text-[var(--secondary)] transition hover:bg-[var(--soft)] md:hidden"
          aria-label="toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="absolute left-0 top-full w-full border-b border-[var(--border)] bg-[var(--card)] px-5 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/main"}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-[var(--soft)] text-[var(--softText)]"
                        : "text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--secondary)]"
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.name}
                </NavLink>
              );
            })}
          </div>

          <div className="mt-4 flex gap-3 border-t border-[var(--border)] pt-4">
            <button
              onClick={() => {
                navigate("/main/settings");
                setIsMenuOpen(false);
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--soft)] px-4 py-3 text-sm font-medium text-[var(--secondary)]"
            >
              <Settings size={17} />
              settings
            </button>

            <button
              onClick={handleLogout}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              <LogOut size={17} />
              logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
