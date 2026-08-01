import { MoveHorizontal } from "lucide-react";
import { useState } from "react";

import bridal from "@/assets/feat-bridal.jpg";
import colour from "@/assets/feat-colour.jpg";
import gal_beard from "@/assets/gal-beard.jpg";
import keratin from "@/assets/feat-keratin.jpg";
import { Reveal, SectionHeading } from "./Reveal";
import { cn } from "@/lib/utils";

const CASES = [
  { label: "Hair Transformation", image: bridal },
  { label: "Hair Colour", image: colour },
  { label: "Keratin", image: keratin },
  { label: "Beard Styling", image: gal_beard },
];

function Comparison({ image, label }: { image: string; label: string }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-[var(--shadow-luxe)]">
      <div className="relative aspect-[4/3] select-none">
        <img
          src={image}
          alt={`${label} result at Noble Evergreen Unisex Salon`}
          loading="lazy"
          width={1024}
          height={1024}
          className="absolute inset-0 size-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={image}
            alt={`${label} before treatment`}
            loading="lazy"
            width={1024}
            height={1024}
            className="size-full object-cover brightness-90 saturate-[0.15] contrast-[0.9]"
          />
        </div>

        <span
          className="pointer-events-none absolute inset-y-0 w-px bg-gold"
          style={{ left: `${position}%` }}
        />
        <span
          className="pointer-events-none absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-r from-gold-soft to-gold text-accent-foreground shadow-[var(--shadow-gold)]"
          style={{ left: `${position}%` }}
        >
          <MoveHorizontal className="size-5" />
        </span>

        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-secondary/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-secondary-foreground">
          Before
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-primary/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-primary-foreground">
          After
        </span>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label={`${label} before and after comparison`}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="px-6 py-5 font-display text-lg font-semibold">{label}</p>
    </div>
  );
}

export function BeforeAfter() {
  const [active, setActive] = useState(0);
  const current = CASES[active]!;

  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Before & After"
          title="Real transformations, drag to reveal"
          subtitle="Slide across each image to see the difference our stylists create."
        />

        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {CASES.map((item, index) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={cn(
                "rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-all duration-300",
                active === index
                  ? "border-transparent bg-gradient-emerald text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-gold hover:text-gold",
              )}
            >
              {item.label}
            </button>
          ))}
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <Comparison image={current.image} label={current.label} />
        </Reveal>
      </div>
    </section>
  );
}
