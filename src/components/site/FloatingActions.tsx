import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, CalendarCheck, Home, Images, MessageCircle, Phone, Scissors } from "lucide-react";
import { useEffect, useState } from "react";

import { SALON, waLink } from "@/lib/salon";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-3 sm:bottom-8">
        <a
          href={waLink("Hi Noble Evergreen, I'd like to book an appointment.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="animate-luxe-float grid size-13 place-items-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-luxe)] transition-transform duration-300 hover:scale-110"
        >
          <MessageCircle className="size-6" />
        </a>
        <a
          href={`tel:${SALON.phone}`}
          aria-label="Call the salon"
          className="grid size-13 place-items-center rounded-full bg-gradient-emerald text-primary-foreground shadow-[var(--shadow-luxe)] transition-transform duration-300 hover:scale-110"
        >
          <Phone className="size-5" />
        </a>
        <AnimatePresence>
          {showTop ? (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="grid size-13 place-items-center rounded-full border border-gold/50 bg-background/80 text-gold backdrop-blur-md transition-transform duration-300 hover:scale-110"
            >
              <ArrowUp className="size-5" />
            </motion.button>
          ) : null}
        </AnimatePresence>
      </div>

      <nav
        aria-label="Mobile quick navigation"
        className="glass fixed inset-x-0 bottom-0 z-40 flex items-center justify-around px-2 py-2.5 lg:hidden"
      >
        {[
          { href: "#home", label: "Home", icon: Home },
          { href: "#services", label: "Services", icon: Scissors },
          { href: "#gallery", label: "Gallery", icon: Images },
          { href: "#book", label: "Book", icon: CalendarCheck },
        ].map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={href}
            className="flex flex-1 flex-col items-center gap-1 rounded-2xl py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-primary"
          >
            <Icon className="size-5" />
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}

export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {done ? null : (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] grid place-items-center bg-secondary"
        >
          <div className="text-center">
            <motion.span
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto grid size-20 place-items-center rounded-full bg-gradient-emerald font-display text-3xl text-primary-foreground"
            >
              N
            </motion.span>
            <p className="mt-6 font-display text-xl text-secondary-foreground">Noble Evergreen</p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.4em] text-gold">Unisex Salon</p>
            <div className="mx-auto mt-7 h-px w-40 overflow-hidden bg-secondary-foreground/20">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity }}
                className="h-full w-full bg-gradient-to-r from-transparent via-gold to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
