import React from "react";
import { Sidebar } from "./Sidebar";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";
import { useT } from "../i18n";
import logoBlack from "../assets/logo_ya coloured black.png";
import logoWhite from "../assets/logo_ya.png";

export function Layout({ children }: { children: React.ReactNode }) {
  const { admin, logout } = useAuth();
  const { theme, toggleTheme, lang, setLang } = useSettings();

  const { t } = useT();

  return (
    // top-level background / text colors respond to theme
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            {/* small logo for header (switches by theme) */}
            {/* <img src={theme === "dark" ? logoWhite : logoBlack} alt="logo" className="w-28 h-auto" /> */}
            <h1 className="text-lg font-semibold text-primary-600 dark:text-primary-300">{t("header.title")}</h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Language selector */}
            <label className="sr-only">Language</label>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as any)}
              className="text-sm bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md px-2 py-1"
            >
              <option value="uz">O'zbek</option>
              <option value="ru">Русский</option>
              <option value="en">English</option>
            </select>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600"
            >
              {theme === "dark" ? "🌙" : "☀️"}
            </button>

            <span className="text-sm text-slate-500 hidden sm:inline">
              {lang === "uz" ? "Salom," : lang === "ru" ? "Привет," : "Hello,"}{" "}
              <span className="font-medium text-slate-700 dark:text-slate-100">{admin?.username}</span>
            </span>

            <button
              onClick={logout}
              className="text-sm px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600"
            >
              {lang === "uz" ? "Chiqish" : lang === "ru" ? "Выйти" : "Sign out"}
            </button>
          </div>
        </header>
        <main className="flex-1 p-6 bg-white dark:bg-black">{children}</main>
      </div>
    </div>
  );
}
