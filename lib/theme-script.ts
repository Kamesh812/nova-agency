/** localStorage key that remembers the visitor's choice. */
export const THEME_STORAGE_KEY = "nova-theme";

/**
 * Runs in <head> before the page is painted (see app/layout.tsx), so a
 * visitor who chose dark mode never sees a flash of the light theme.
 * The site always starts in light mode; it only turns dark when the visitor
 * has picked dark mode with the navbar toggle (saved in localStorage).
 * Wrapped in try/catch because localStorage can throw (private mode, blocked
 * storage); the page then simply stays light.
 */
export const themeScript = `(function(){try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}})()`;
