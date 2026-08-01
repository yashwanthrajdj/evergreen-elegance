import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";

import { LuxeButton } from "./LuxeButton";
import { Reveal, SectionHeading } from "./Reveal";
import { SALON, waLink } from "@/lib/salon";

export function Contact() {
  return (
    <section id="contact" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Visit us in Malur"
          subtitle="We're right on NH-207, above Domino's Pizza — easy to find, easy to park."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="glass h-full rounded-[2.5rem] p-8 sm:p-10">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-emerald text-primary-foreground">
                  <MapPin className="size-5" />
                </span>
                <address className="not-italic">
                  <h3 className="font-display text-xl font-semibold">Address</h3>
                  {SALON.address.map((line) => (
                    <p key={line} className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </address>
              </div>

              <div className="mt-8 flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-emerald text-primary-foreground">
                  <Clock className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">Business Hours</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{SALON.hours}</p>
                </div>
              </div>

              <div className="mt-8 flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-emerald text-primary-foreground">
                  <Phone className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">Call or WhatsApp</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{SALON.phoneDisplay}</p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <LuxeButton href={`tel:${SALON.phone}`} variant="emerald">
                  <Phone className="size-4" />
                  Call Now
                </LuxeButton>
                <LuxeButton
                  href={waLink("Hi, I'd like to know more about your services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                >
                  <MessageCircle className="size-4" />
                  WhatsApp
                </LuxeButton>
                <LuxeButton
                  href={`https://www.google.com/maps/search/?api=1&query=${SALON.mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  <Navigation className="size-4" />
                  Get Directions
                </LuxeButton>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full overflow-hidden rounded-[2.5rem] border border-gold/30 shadow-[var(--shadow-luxe)]">
              <iframe
                title="Map to Noble Evergreen Unisex Salon, Malur"
                src={`https://www.google.com/maps?q=${SALON.mapsQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[26rem] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
