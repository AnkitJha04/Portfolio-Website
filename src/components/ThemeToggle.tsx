import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

function apply(theme: "dark" | "light") {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const stored = localStorage.getItem("aj-theme");
    const next = stored === "light" ? "light" : "dark";
    setTheme(next);
    apply(next);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    apply(next);
    localStorage.setItem("aj-theme", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="glass-soft magnetic relative flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
    >
      <FiSun
        className={`absolute h-4 w-4 transition-all duration-500 ${theme === "light" ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0"}`}
      />
      <FiMoon
        className={`absolute h-4 w-4 transition-all duration-500 ${theme === "dark" ? "scale-100 rotate-0 opacity-100" : "scale-50 rotate-90 opacity-0"}`}
      />
    </button>
  );
}