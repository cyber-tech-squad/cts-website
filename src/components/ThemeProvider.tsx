"use client";

import { Moon, Sun } from "lucide-react";
import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";
const ThemeContext = createContext<{
  theme: Theme | null;
  toggleTheme: () => void;
} | null>(null);

export function ThemeProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    function readSavedTheme(): Theme | null {
      try {
        const saved = window.localStorage.getItem("cts-theme");
        return saved === "light" || saved === "dark" ? saved : null;
      } catch {
        return null;
      }
    }

    function applyTheme(theme: Theme) {
      root.dataset.theme = theme;
      setTheme(theme);
    }

    const storedTheme = readSavedTheme();
    const initialTheme = storedTheme ?? (media.matches ? "dark" : "light");
    applyTheme(initialTheme);

    function syncTheme(event: StorageEvent) {
      if (event.key !== "cts-theme") return;
      const nextTheme =
        event.newValue === "light" || event.newValue === "dark"
          ? event.newValue
          : media.matches
            ? "dark"
            : "light";
      applyTheme(nextTheme);
    }

    function syncSystemTheme(event: MediaQueryListEvent) {
      if (!readSavedTheme()) applyTheme(event.matches ? "dark" : "light");
    }

    window.addEventListener("storage", syncTheme);
    media.addEventListener("change", syncSystemTheme);
    return () => {
      window.removeEventListener("storage", syncTheme);
      media.removeEventListener("change", syncSystemTheme);
    };
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const current: Theme = root.dataset.theme === "dark" ? "dark" : "light";
    const next: Theme = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    setTheme(next);
    try {
      window.localStorage.setItem("cts-theme", next);
    } catch {
      // The current page theme still changes when browser storage is disabled.
    }
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function ThemeToggle() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("ThemeToggle doit être rendu dans ThemeProvider");
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={context.toggleTheme}
      aria-label={
        context.theme === null
          ? "Changer le thème"
          : context.theme === "dark"
            ? "Activer le thème clair"
            : "Activer le thème sombre"
      }
    >
      <Sun aria-hidden className="theme-icon-light" />
      <Moon aria-hidden className="theme-icon-dark" />
    </button>
  );
}
