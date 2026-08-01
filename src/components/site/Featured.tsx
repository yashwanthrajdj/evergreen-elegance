import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import bridal from "@/assets/feat-bridal.jpg";
import colour from "@/assets/feat-colour.jpg";
import keratin from "@/assets/feat-keratin.jpg";
import pedicure from "@/assets/feat-pedicure.jpg";
import { Reveal, SectionHeading } from "./Reveal";
import { waLink } from "@/lib/salon";

const FEATURED = [
  {
    title: "Crystal Pedicure",
    desc: "Our signature crystal-infused soak, exfoliation and massage ritual.",
    price: "From ₹900",
    image: pedicure,
  },
  {
    title: "Hair Colour",
    desc: "Global colour, highlights and balayage using ammonia-free premium colour.",
    price: "From ₹1,200",
    image: colour,
  },
  {
    title: "Keratin Treatment",
    desc: "Glass-smooth, frizz-free hair that lasts through Malur monsoons.",
    price: "From ₹3,000",
    image: keratin,
  },
  {
    title: "Bridal Makeover",
    desc: "Pre-bridal skin prep, HD makeup, draping and hair artistry.",
    price: "From ₹8,000",
    image: bridal,
  },
];

export function Featured() {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Featured Services" title="The treatments our clients travel for" />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {FEATURED.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <motion.a
                href={waLink(`Hi, I'm interested in ${item.title} at Noble Evergreen.`)}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative block h-[26rem] overflow-hidden rounded-[2rem] shadow-[var(--shadow-luxe)]"
              >
                <img
                  src={item.image}
                  alt={`${item.title} at Noble Evergreen Unisex Salon, Malur`}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-veil opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{item.price}</p>
                  <h3 className="mt-3 flex items-center gap-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {item.title}
                    <ArrowUpRight className="size-5 text-gold transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">{item.desc}</p>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
