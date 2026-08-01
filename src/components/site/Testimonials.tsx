import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { LuxeButton } from "./LuxeButton";
import { Reveal, SectionHeading } from "./Reveal";
import { TESTIMONIALS } from "@/lib/salon";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const perView = 3;

  useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % TESTIMONIALS.length),
      6000,
    );
    return () => window.clearInterval(timer);
  }, []);

  const visible = Array.from(
    { length: perView },
    (_, offset) => TESTIMONIALS[(index + offset) % TESTIMONIALS.length]!,
  );

  return (
    <section id="reviews" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Reviews"
          title="Rated 4.9 by 171+ happy clients"
          subtitle="Honest words from the people of Malur who trust us with their hair, skin and big days."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((review, position) => (
              <motion.article
                key={`${review.name}-${index}`}
                layout
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.55, delay: position * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className={
                  position > 0
                    ? "hover-lift hidden rounded-[2rem] border border-border bg-card p-8 lg:block"
                    : "hover-lift rounded-[2rem] border border-border bg-card p-8"
                }
              >
                <Quote className="size-7 text-gold/60" />
                <div className="mt-5 flex gap-1" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, star) => (
                    <Star key={star} className="size-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  “{review.text}”
                </p>
                <div className="mt-7 flex items-center gap-4 border-t border-border pt-6">
                  <span className="grid size-11 place-items-center rounded-full bg-gradient-emerald font-display text-base text-primary-foreground">
                    {review.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{review.name}</span>
                    <span className="block text-xs text-muted-foreground">{review.role}</span>
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() =>
              setIndex((value) => (value - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
            }
            className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => setIndex((value) => (value + 1) % TESTIMONIALS.length)}
            className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronRight className="size-5" />
          </button>
          <LuxeButton
            href="https://www.google.com/search?q=Noble+Evergreen+Unisex+Salon+Malur"
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="sm"
          >
            Read Google Reviews
          </LuxeButton>
        </div>
      </div>
    </section>
  );
}
