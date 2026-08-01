import * as Icons from "lucide-react";
import { useState } from "react";

import { LuxeButton } from "./LuxeButton";
import { Reveal, SectionHeading } from "./Reveal";
import { SERVICES, waLink } from "@/lib/salon";
import { cn } from "@/lib/utils";

const GROUPS = ["All", "Hair", "Grooming", "Skin", "Hands & Feet", "Makeup"] as const;

export function Services() {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  const list = group === "All" ? SERVICES : SERVICES.filter((service) => service.group === group);

  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Signature treatments, honestly priced"
          subtitle="From a precision haircut to a full bridal transformation — every service is delivered with professional products and unhurried care."
        />

        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {GROUPS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setGroup(item)}
              aria-pressed={group === item}
              className={cn(
                "rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-all duration-300",
                group === item
                  ? "border-transparent bg-gradient-emerald text-primary-foreground shadow-[var(--shadow-luxe)]"
                  : "border-border text-muted-foreground hover:border-gold hover:text-gold",
              )}
            >
              {item}
            </button>
          ))}
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((service, index) => {
            const Icon = (Icons[service.icon as keyof typeof Icons] ??
              Icons.Sparkles) as Icons.LucideIcon;
            return (
              <Reveal key={service.name} delay={Math.min(index, 6) * 0.05}>
                <article className="group hover-lift relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7">
                  <span className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-gold/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors duration-500 group-hover:bg-gradient-emerald group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      {service.group}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold">{service.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.desc}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                    <p className="text-sm">
                      <span className="text-xs text-muted-foreground">Starting at </span>
                      <span className="font-display text-lg text-gold">₹{service.price}</span>
                    </p>
                    <LuxeButton
                      href={waLink(`Hi, I'd like to book ${service.name} at Noble Evergreen.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="sm"
                      magnetic={false}
                      aria-label={`Book ${service.name}`}
                    >
                      Book Now
                    </LuxeButton>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
