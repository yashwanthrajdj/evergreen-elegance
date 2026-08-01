import { Eye, Gem, Sparkles, Target } from "lucide-react";
import { motion } from "motion/react";

import aboutImage from "@/assets/about-team.jpg";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    title: "Our Mission",
    desc: "Make world-class salon care accessible to every family in Malur.",
    icon: Target,
  },
  {
    title: "Our Vision",
    desc: "Become Karnataka's most trusted neighbourhood luxury salon brand.",
    icon: Eye,
  },
  {
    title: "Luxury Products",
    desc: "Professional-grade brands chosen for Indian hair and skin.",
    icon: Gem,
  },
  {
    title: "Premium Experience",
    desc: "Unhurried consultations, spotless spaces, warm hospitality.",
    icon: Sparkles,
  },
];

export function About() {
  return (
    <section id="about" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[2.5rem] shadow-[var(--shadow-luxe-lg)]"
          >
            <img
              src={aboutImage}
              alt="The Noble Evergreen Unisex Salon team in their Malur studio"
              loading="lazy"
              width={1024}
              height={1280}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="glass absolute bottom-6 left-6 right-6 rounded-3xl p-5">
              <p className="font-display text-2xl">7+ Years</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                Serving Malur with care
              </p>
            </div>
          </motion.div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold">About Us</p>
            <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
              Who we are
            </h2>
            <div className="gold-rule mt-6" />
            <p className="mt-6 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              Noble Evergreen Unisex Salon was born from a simple belief — that a salon visit should
              feel like an escape, not an errand. Set on Adarsh Nagar 7th Main in Malur, our studio
              brings together certified stylists, luxury products and a calm, elegant space where
              men and women are equally at home.
            </p>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              Whether it is a quick beard trim before work or a full bridal transformation, you get
              the same attention: a real consultation, honest advice and finishing touches that make
              the difference.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.07}>
                <article className="hover-lift h-full rounded-3xl border border-border bg-card p-6">
                  <pillar.icon className="size-5 text-gold" />
                  <h3 className="mt-4 font-display text-lg font-semibold">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.desc}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
