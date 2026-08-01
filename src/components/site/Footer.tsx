import { Facebook, Instagram, MessageCircle } from "lucide-react";

import { NAV_LINKS, SALON, SERVICES, waLink } from "@/lib/salon";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-gradient-emerald font-display text-lg text-primary-foreground">
                N
              </span>
              <span>
                <span className="block font-display text-lg font-semibold">Noble Evergreen</span>
                <span className="block text-[10px] uppercase tracking-[0.3em] text-gold">
                  Unisex Salon
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-secondary-foreground/70">
              Premium hair, skin and grooming services for men and women in Malur, Karnataka.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { href: SALON.instagram, icon: Instagram, label: "Instagram" },
                { href: SALON.facebook, icon: Facebook, label: "Facebook" },
                { href: waLink("Hi Noble Evergreen!"), icon: MessageCircle, label: "WhatsApp" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-secondary-foreground/20 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:text-gold"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Quick links">
            <h3 className="font-display text-lg font-semibold">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-secondary-foreground/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-lg font-semibold">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.slice(0, 8).map((service) => (
                <li key={service.name}>
                  <a
                    href="#services"
                    className="text-secondary-foreground/70 transition-colors hover:text-gold"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Contact</h3>
            <address className="mt-5 space-y-2 text-sm not-italic text-secondary-foreground/70">
              {SALON.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="pt-2">
                <a href={`tel:${SALON.phone}`} className="transition-colors hover:text-gold">
                  {SALON.phoneDisplay}
                </a>
              </p>
            </address>
            <h3 className="mt-8 font-display text-lg font-semibold">Business Hours</h3>
            <p className="mt-3 text-sm text-secondary-foreground/70">{SALON.hours}</p>
          </div>
        </div>

        <div className="mt-14 border-t border-secondary-foreground/15 pt-6 text-center text-xs text-secondary-foreground/60">
          © {new Date().getFullYear()} {SALON.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
