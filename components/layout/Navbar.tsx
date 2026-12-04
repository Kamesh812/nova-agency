"use client";

// This is a Client Component because it holds state (menu open/closed) and
// listens to browser events. Everything else on the page can stay on the server.

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useIsDark } from "@/lib/theme";
import { cn } from "@/lib/utils";

const MENU_ID = "mobile-menu";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  // While the mobile menu is open: lock page scroll, close on Escape,
  // and close automatically if the window grows to desktop width.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && setIsOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);

    // Cleanup runs when the menu closes or the component unmounts
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [isOpen]);

  // Over dark sections (marked data-nav="dark": the hero, Work and footer) the
  // bar turns dark too. A passive scroll listener checks which section is
  // directly under the bar. The state starts as `true` because the page loads
  // on the dark hero; jumping to an anchor or restoring a scroll position
  // fires a scroll event, which corrects it.
  const [overDark, setOverDark] = useState(true);
  useEffect(() => {
    const BAR_BOTTOM = 80;
    const onScroll = () => {
      const darkSections = document.querySelectorAll<HTMLElement>('[data-nav="dark"]');
      setOverDark(
        Array.from(darkSections).some((section) => {
          const { top, bottom } = section.getBoundingClientRect();
          return top <= BAR_BOTTOM && bottom > BAR_BOTTOM;
        }),
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // In dark mode the bar is always dark. In light mode it is dark over the
  // dark sections, and light while the (cream) mobile menu is open.
  const isDarkMode = useIsDark();
  const dark = isDarkMode || (overDark && !isOpen);

  // Shared style for the round icon buttons (theme toggle, menu button)
  const iconButtonClass = dark
    ? "bg-cream/10 text-cream hover:bg-cream hover:text-ink"
    : "bg-sand hover:bg-ink hover:text-cream";

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        dark ? "bg-ink text-cream" : "bg-cream text-ink",
      )}
    >
      <Container as="nav" aria-label="Main" className="flex h-16 items-center justify-between md:h-20">
        <a href="#top" aria-label="NOVA Studio, back to top" onClick={closeMenu}>
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative py-2 text-[15px] font-medium after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Wrapper controls visibility, so it never fights the button's own display class */}
          <div className="hidden sm:block">
            <ButtonLink
              href="#contact"
              variant={dark ? "outline-light" : "primary"}
              icon={<ArrowUpRight size={18} />}
            >
              Start a project
            </ButtonLink>
          </div>

          <ThemeToggle className={iconButtonClass} />

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls={MENU_ID}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className={cn(
              "grid size-11 place-items-center rounded-full transition-colors md:hidden",
              iconButtonClass,
            )}
          >
            {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu panel. AnimatePresence lets it animate out before unmounting. */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={MENU_ID}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-cream md:hidden dark:bg-night dark:text-cream"
          >
            <Container className="flex min-h-full flex-col justify-between pt-8 pb-10">
              <ul className="flex flex-col gap-2">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * index + 0.08, duration: 0.4 }}
                  >
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      className="block py-2 font-display text-5xl tracking-tight transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <ButtonLink
                href="#contact"
                onClick={closeMenu}
                variant={isDarkMode ? "accent" : "primary"}
                icon={<ArrowUpRight size={18} />}
                className="mt-12 w-full"
              >
                Start a project
              </ButtonLink>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
