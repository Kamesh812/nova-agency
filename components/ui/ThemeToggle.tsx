"use client";

import { Moon, Sun } from "lucide-react";
import { setDarkMode, useIsDark } from "@/lib/theme";
import { cn } from "@/lib/utils";

/**
 * Round button that switches between light and dark mode.
 * It shows the mode you will switch TO (a moon in light mode, a sun in dark
 * mode), and its accessible name says the same.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const isDark = useIsDark();

  return (
    <button
      type="button"
      onClick={() => setDarkMode(!isDark)}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={cn("grid size-11 place-items-center rounded-full transition-colors", className)}
    >
      {isDark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
    </button>
  );
}
