import React from "react";
import { NavLink } from "react-router-dom";
import { useT } from "../i18n";
import { useSettings } from "../context/SettingsContext";
import logoBlack from "../assets/logo_ya coloured black.png";
import logoWhite from "../assets/logo_ya.png";

// nav items keys; labels come from translations
const navItems = [
  { to: "/", key: "nav.home", icon: "📊", end: true },
  { to: "/courses", key: "nav.courses", icon: "📚" },
  { to: "/teachers", key: "nav.teachers", icon: "🧑‍🏫" },
  { to: "/branches", key: "nav.branches", icon: "🏢" },
  { to: "/events", key: "nav.events", icon: "🎉" },
  { to: "/countries", key: "nav.countries", icon: "🌍" },
  { to: "/enrollments", key: "nav.enrollments", icon: "📝" },
  { to: "/messages", key: "nav.messages", icon: "✉️" },
  { to: "/settings", key: "nav.settings", icon: "⚙️" },
];

export function Sidebar() {
  const { t } = useT();
  const { theme } = useSettings();

  const logoSrc = theme === "dark" ? logoWhite : logoBlack;

  return (
    <aside className="w-64 shrink-0 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 h-screen sticky top-0 flex flex-col">
      <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-700">
        <img src={logoSrc} width={150} height={100} alt="logo" />
      </div>
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                isActive ? "bg-primary-500 text-white" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
              }`
            }
          >
            <span>{item.icon}</span>
            {t(item.key)}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
