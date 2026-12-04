import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "./theme-script";

/*
 * Dark mode is a `dark` class on <html>. The class itself is the single source
 * of truth: the head script sets it before paint, the toggle flips it, and any
 * component can read it with useIsDark().
 */

/** Calls `onChange` whenever the class list of <html> changes. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains("dark");

// The server cannot know the visitor's theme, so it renders the light state.
// React uses this value while hydrating, then re-renders with the real one,
// which avoids a hydration mismatch.
const getServerSnapshot = () => false;

/** True while dark mode is on. Re-renders the component when it changes. */
export function useIsDark() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Switches the theme and remembers the choice for the next visit. */
export function setDarkMode(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
  } catch {
    // Storage is unavailable: the theme still changes for this visit.
  }
}
