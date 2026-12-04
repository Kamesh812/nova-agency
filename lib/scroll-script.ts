/**
 * Runs in <head> before the page is painted (see app/layout.tsx), so every
 * fresh load starts at the top of the hero:
 *
 * - `history.scrollRestoration = "manual"` stops the browser from restoring
 *   the previous scroll position when the page is reloaded or reopened
 *   (mobile browsers do this when you come back to a tab).
 * - If the address ends in a section link such as `#services` (added when a
 *   visitor taps a menu link), it is removed with `history.replaceState`
 *   before the browser can jump to that section. Menu links still scroll to
 *   their sections as usual once the page has loaded.
 *
 * Wrapped in try/catch so an unusual browser simply keeps its default.
 */
export const scrollScript = `(function(){try{history.scrollRestoration="manual";if(location.hash){history.replaceState(null,"",location.pathname+location.search)}window.scrollTo(0,0)}catch(e){}})()`;
