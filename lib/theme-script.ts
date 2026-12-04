/** localStorage key that remembers the visitor's choice. */
export const THEME_STORAGE_KEY = "nova-theme";

/**
 * Runs in <head> before the page is painted (see app/layout.tsx), so a
 * visitor who chose dark mode never sees a flash of the light theme.
 * Order: the saved choice, otherwise the operating system's setting.
 * Wrapped in try/catch because localStorage can throw (private mode, blocked
 * storage); the page then simply stays light.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})()`;
