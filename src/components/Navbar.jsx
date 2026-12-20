import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import {
  WandSparkles,
  House,
  CheckSquare,
  CloudSun,
  LogOut,
  Settings,
  Crown,
} from "lucide-react";
import { Auth } from "../context/AuthContext";

const Navbar = () => {
  const { setLoggedInUser } = useContext(Auth);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    navigate("/");
  };

  const navItems = [
    { name: "Home", path: "/main", icon: House },
    { name: "Tasks", path: "/main/tasks", icon: CheckSquare },
    { name: "Weather", path: "/main/weather", icon: CloudSun },
    { name: "Allegiance", path: "/main/sorting-hat", icon: Crown },
  ];

  return (
    <nav className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-8 py-4">
      <div className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-[var(--secondary)]">
        <WandSparkles size={23} className="text-[var(--primary)]" />
        lumos<span className="text-[var(--accent)]">.</span>
      </div>

      <div className="flex items-center gap-2">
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

      <div className="flex items-center gap-3">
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
    </nav>
  );
};

export default Navbar;
