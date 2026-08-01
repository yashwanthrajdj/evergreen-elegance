import { AnimatePresence, motion } from "motion/react";
import { Instagram, X } from "lucide-react";
import { useEffect, useState } from "react";

import bridal from "@/assets/feat-bridal.jpg";
import colour from "@/assets/feat-colour.jpg";
import keratin from "@/assets/feat-keratin.jpg";
import pedicure from "@/assets/feat-pedicure.jpg";
import galBeard from "@/assets/gal-beard.jpg";
import galInterior from "@/assets/gal-interior.jpg";
import galSkin from "@/assets/gal-skin.jpg";
import galStyling from "@/assets/gal-styling.jpg";
import { Reveal, SectionHeading } from "./Reveal";
import { SALON } from "@/lib/salon";

const IMAGES = [
  { src: galInterior, caption: "Salon Interior", span: "sm:row-span-2" },
  { src: galStyling, caption: "Hair Styling", span: "" },
  { src: galSkin, caption: "Skin Treatments", span: "" },
  { src: pedicure, caption: "Crystal Pedicure", span: "" },
  { src: colour, caption: "Hair Colour", span: "sm:row-span-2" },
  { src: bridal, caption: "Bridal", span: "" },
  { src: keratin, caption: "Keratin Shine", span: "" },
  { src: galBeard, caption: "Beard Styling", span: "" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="gallery" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Inside Noble Evergreen"
          subtitle="A look at our space, our work and the little details that make the experience feel premium."
        />

        <div className="mt-16 grid auto-rows-[13rem] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {IMAGES.map((image, index) => (
            <Reveal
              key={image.caption}
              delay={Math.min(index, 6) * 0.05}
              className={`${image.span} h-full`}
            >
              <button
                type="button"
                onClick={() => setOpen(index)}
                className="group relative block size-full overflow-hidden rounded-3xl"
                aria-label={`View ${image.caption} photo`}
              >
                <img
                  src={image.src}
                  alt={`${image.caption} — Noble Evergreen Unisex Salon, Malur`}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-115"
                />
                <span className="absolute inset-0 bg-gradient-veil opacity-40 transition-opacity duration-500 group-hover:opacity-80" />
                <span className="absolute inset-x-0 bottom-0 p-4 text-left text-xs uppercase tracking-[0.2em] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {image.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <a
            href={SALON.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-gold"
          >
            <Instagram className="size-4" />
            Follow our Instagram feed for daily transformations
          </a>
        </Reveal>
      </div>

      <AnimatePresence>
        {open !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={IMAGES[open]!.caption}
            className="fixed inset-0 z-[60] grid place-items-center bg-secondary/90 p-5 backdrop-blur-md"
            onClick={() => setOpen(null)}
          >
            <button
              type="button"
              aria-label="Close preview"
              className="absolute right-6 top-6 grid size-11 place-items-center rounded-full border border-white/30 text-white"
              onClick={() => setOpen(null)}
            >
              <X className="size-5" />
            </button>
            <motion.img
              key={open}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              src={IMAGES[open]!.src}
              alt={IMAGES[open]!.caption}
              className="max-h-[82svh] w-auto rounded-[2rem] object-contain shadow-[var(--shadow-luxe-lg)]"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
