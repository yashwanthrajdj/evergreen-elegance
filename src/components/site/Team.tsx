import { Facebook, Instagram, MessageCircle } from "lucide-react";

import { Reveal, SectionHeading } from "./Reveal";
import { SALON, TEAM, waLink } from "@/lib/salon";

export function Team() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our Team"
          title="The artists behind every look"
          subtitle="Certified stylists and therapists who keep learning, so your look always feels current."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.08}>
              <article className="group hover-lift relative h-full overflow-hidden rounded-[2rem] border border-border bg-card p-8 text-center">
                <span className="pointer-events-none absolute inset-x-8 -top-24 h-40 rounded-full bg-primary/15 blur-3xl transition-opacity duration-500 group-hover:bg-gold/25" />
                <span className="relative mx-auto grid size-20 place-items-center rounded-full bg-gradient-emerald font-display text-2xl text-primary-foreground shadow-[var(--shadow-luxe)]">
                  {member.name
                    .split(" ")
                    .map((part) => part.charAt(0))
                    .join("")}
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold">{member.name}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-gold">
                  {member.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                <div className="mt-6 flex justify-center gap-3">
                  {[
                    { href: SALON.instagram, icon: Instagram, label: "Instagram" },
                    { href: SALON.facebook, icon: Facebook, label: "Facebook" },
                    {
                      href: waLink(`Hi, I'd like to book with ${member.name}.`),
                      icon: MessageCircle,
                      label: "WhatsApp",
                    },
                  ].map(({ href, icon: Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on ${label}`}
                      className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:text-gold"
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
