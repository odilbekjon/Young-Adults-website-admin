import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

type Settings = {
  theme: Theme;
  lang: "uz" | "ru" | "en";
};

type SettingsContextValue = Settings & {
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  setLang: (l: "uz" | "ru" | "en") => void;
};

const KEY = "ya_settings_v1";

const defaultSettings: Settings = { theme: "light", lang: "uz" };

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultSettings.theme;
      const parsed = JSON.parse(raw) as Settings;
      return parsed.theme || defaultSettings.theme;
    } catch {
      return defaultSettings.theme;
    }
  });

  const [lang, setLangState] = useState<"uz" | "ru" | "en">(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultSettings.lang;
      const parsed = JSON.parse(raw) as Settings;
      return (parsed.lang as "uz" | "ru" | "en") || defaultSettings.lang;
    } catch {
      return defaultSettings.lang;
    }
  });

  useEffect(() => {
    const s: Settings = { theme, lang };
    localStorage.setItem(KEY, JSON.stringify(s));
  }, [theme, lang]);

  useEffect(() => {
    // Apply theme by toggling the `dark` class on document.documentElement and body
    // Also set data-theme attribute for wider compatibility with some selectors.
    if (typeof document !== "undefined") {
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
        document.body.classList.add("dark");
        document.documentElement.setAttribute("data-theme", "dark");
        document.body.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        document.body.classList.remove("dark");
        document.documentElement.setAttribute("data-theme", "light");
        document.body.setAttribute("data-theme", "light");
      }
    }
  }, [theme]);

  function setTheme(t: Theme) {
    setThemeState(t);
  }

  function toggleTheme() {
    setThemeState((v) => (v === "dark" ? "light" : "dark"));
  }

  function setLang(l: "uz" | "ru" | "en") {
    setLangState(l);
  }

  return (
    <SettingsContext.Provider value={{ theme, lang, setTheme, toggleTheme, setLang }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
