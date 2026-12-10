"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "snat-theme";

interface ThemeToggleProps {
  variant?: "hero" | "default";
  className?: string;
}

export function ThemeToggle({ variant = "default", className = "" }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const currentlyDark = document.documentElement.classList.contains("dark");
    setIsDark(currentlyDark);
    setMounted(true);

    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const nextDark = event.newValue === "dark";
      document.documentElement.classList.toggle("dark", nextDark);
      setIsDark(nextDark);
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    setIsDark(nextDark);
    try {
      localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions)
    }

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", nextDark ? "#111110" : "#faf8f5");
    }
  };

  const styleClasses =
    variant === "hero"
      ? "border-ivory/35 text-ivory hover:bg-ivory/15 hover:border-ivory/70"
      : "border-hairline text-obsidian hover:border-obsidian hover:bg-stone/70";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={mounted ? (isDark ? "Switch to light mode" : "Switch to dark mode") : "Toggle color theme"}
      aria-pressed={mounted ? isDark : undefined}
      title={mounted ? (isDark ? "Light mode" : "Dark mode") : "Toggle theme"}
      className={`inline-flex items-center justify-center w-10 h-10 border transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze ${styleClasses} ${className}`}
    >
      {mounted ? (
        isDark ? (
          <Sun className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Moon className="w-4 h-4" aria-hidden="true" />
        )
      ) : (
        <Moon className="w-4 h-4 opacity-70" aria-hidden="true" />
      )}
    </button>
  );
}
