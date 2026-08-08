import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

const KEY = "aj-theme";
const listeners = new Set<(t: Theme) => void>();
let current: Theme = "dark";

export function applyTheme(theme: Theme) {
  current = theme;
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l(theme));
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(current);

  useEffect(() => {
    let stored: Theme = "dark";
    try {
      stored = localStorage.getItem(KEY) === "light" ? "light" : "dark";
    } catch {
      /* storage unavailable */
    }
    applyTheme(stored);
    const listener = (t: Theme) => setTheme(t);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return {
    theme,
    isLight: theme === "light",
    toggle: () => applyTheme(current === "dark" ? "light" : "dark"),
  };
}
