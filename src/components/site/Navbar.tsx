import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { CalendarCheck, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

import { LuxeButton } from "./LuxeButton";
import { NAV_LINKS, SALON } from "@/lib/salon";
import { cn } from "@/lib/utils";

function ThemeToggle({ onDark = false }: { onDark?: boolean }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setDark((value) => !value)}
      className={cn(
        "grid size-10 place-items-center rounded-full border transition-colors hover:border-gold hover:text-gold",
        onDark ? "border-white/40 text-white" : "border-border/70 text-foreground",
      )}
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className="h-[3px] origin-left bg-gradient-to-r from-primary via-gold to-primary"
        style={{ scaleX: progress }}
      />
      <div
        className={cn(
          "transition-all duration-500",
          scrolled ? "glass shadow-[var(--shadow-luxe)]" : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#home" className="group flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-gradient-emerald font-display text-lg text-primary-foreground shadow-[var(--shadow-luxe)]">
              N
            </span>
            <span className="leading-tight">
              <span
                className={cn(
                  "block font-display text-lg font-semibold tracking-tight",
                  scrolled ? "text-foreground" : "text-white",
                )}
              >
                Noble Evergreen
              </span>
              <span className="block text-[10px] uppercase tracking-[0.3em] text-gold">
                Unisex Salon
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "relative text-sm font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full",
                    scrolled ? "text-foreground hover:text-gold" : "text-white/90 hover:text-gold",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ThemeToggle onDark={!scrolled} />
            </div>
            <LuxeButton
              href="#book"
              variant="gold"
              size="sm"
              className="hidden sm:inline-flex"
              aria-label={`Book an appointment at ${SALON.short}`}
            >
              <CalendarCheck className="size-4" />
              Book Appointment
            </LuxeButton>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className={cn(
                "grid size-11 place-items-center rounded-full border transition-colors lg:hidden",
                scrolled ? "border-border text-foreground" : "border-white/40 text-white",
              )}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="glass mx-4 mt-2 rounded-3xl p-5 lg:hidden"
          >
            <ul className="grid gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <LuxeButton href="#book" variant="emerald" size="sm" onClick={() => setOpen(false)}>
                Book Appointment
              </LuxeButton>
              <ThemeToggle />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
