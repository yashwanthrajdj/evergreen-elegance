import * as Icons from "lucide-react";
import { Check, Crown } from "lucide-react";

import { LuxeButton } from "./LuxeButton";
import { Reveal, SectionHeading } from "./Reveal";
import { OFFER_CARDS, PACKAGES, waLink } from "@/lib/salon";
import { cn } from "@/lib/utils";

export function Packages() {
  return (
    <section id="packages" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Packages & Membership"
          title="Loyalty that feels genuinely rewarding"
          subtitle="Choose a membership and enjoy year-round savings, priority slots and complimentary signature treatments."
        />

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {PACKAGES.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.08}>
              <article
                className={cn(
                  "hover-lift relative flex h-full flex-col rounded-[2rem] p-8",
                  plan.featured
                    ? "bg-gradient-emerald text-primary-foreground shadow-[var(--shadow-luxe-lg)]"
                    : "gold-frame bg-card shadow-[var(--shadow-luxe)]",
                )}
              >
                {plan.featured ? (
                  <span className="absolute right-7 top-7 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-soft to-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-foreground">
                    <Crown className="size-3" /> {plan.tag}
                  </span>
                ) : (
                  <span className="text-[10px] uppercase tracking-[0.3em] text-gold">
                    {plan.tag}
                  </span>
                )}
                <h3 className="mt-4 font-display text-3xl font-semibold">{plan.name}</h3>
                <p className="mt-4 flex items-end gap-2">
                  <span className="font-display text-4xl font-semibold">{plan.price}</span>
                  <span
                    className={cn(
                      "pb-1 text-xs",
                      plan.featured ? "text-primary-foreground/70" : "text-muted-foreground",
                    )}
                  >
                    {plan.period}
                  </span>
                </p>
                <ul className="mt-7 flex-1 space-y-3.5 text-sm">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          plan.featured ? "text-gold-soft" : "text-gold",
                        )}
                      />
                      <span
                        className={
                          plan.featured ? "text-primary-foreground/90" : "text-muted-foreground"
                        }
                      >
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>
                <LuxeButton
                  href={waLink(
                    `Hi, I'd like to join the ${plan.name} membership at Noble Evergreen.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={plan.featured ? "gold" : "emerald"}
                  className="mt-8 w-full"
                >
                  Choose {plan.name}
                </LuxeButton>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OFFER_CARDS.map((offer, index) => {
            const Icon = (Icons[offer.icon as keyof typeof Icons] ??
              Icons.Gift) as Icons.LucideIcon;
            return (
              <Reveal key={offer.title} delay={index * 0.07}>
                <article className="hover-lift glass h-full rounded-3xl p-7">
                  <Icon className="size-6 text-gold" />
                  <h3 className="mt-5 font-display text-lg font-semibold">{offer.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{offer.desc}</p>
                  <p className="mt-5 text-sm font-medium text-primary">{offer.price}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-gold/30 bg-surface p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="font-display text-2xl font-semibold">Luxury Gift Cards</h3>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                Gift a signature experience — available from ₹1,000 and redeemable on any service.
              </p>
            </div>
            <LuxeButton
              href={waLink("Hi, I'd like to buy a Noble Evergreen gift card.")}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghostGold"
            >
              Buy a Gift Card
            </LuxeButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
