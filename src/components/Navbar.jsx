import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import {
  WandSparkles,
  House,
  CheckSquare,
  CloudSun,
  BookOpen,
  LogOut,
  Settings,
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
    { name: "Books", path: "/main/books", icon: BookOpen },
  ];

  return (
    <nav className="flex items-center justify-between border-b border-[#eee5e5] bg-[#fffdfb] px-8 py-4">
      <div className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-[#704653]">
        <WandSparkles size={23} className="text-[#b77c8e]" />
        lumos<span className="text-[#c4aa70]">.</span>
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
                    ? "bg-[#f3e9eb] text-[#82485a]"
                    : "text-[#8b7f84] hover:bg-[#faf4f3] hover:text-[#704653]"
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
          className="rounded-lg p-2.5 text-[#8b7f84] transition hover:bg-[#f3e9eb] hover:text-[#704653]"
        >
          <Settings size={19} />
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border border-[#e5a5a5] bg-[#fce4e4] px-4 py-2 text-sm font-medium text-[#b42332] transition hover:border-[#c94a55] hover:bg-[#f8cccc] hover:text-[#991b2b]"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
