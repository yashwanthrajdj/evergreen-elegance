import { motion, useScroll, useTransform } from "motion/react";
import { CalendarCheck, MessageCircle, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import heroImage from "@/assets/hero-salon.jpg";
import { LuxeButton } from "./LuxeButton";
import { SALON, waLink } from "@/lib/salon";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

const floatingCards = [
  { title: "4.9 Rating", sub: "Google reviewed", star: true },
  { title: "171+", sub: "Happy clients", count: true },
  { title: "Professional", sub: "Stylists on floor" },
  { title: "Open Every Day", sub: "9 AM – 9 PM" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section id="home" ref={sectionRef} className="relative isolate min-h-[100svh] overflow-hidden">
      <motion.div className="absolute inset-0 -z-20" style={{ y, scale }}>
        <img
          src={heroImage}
          alt="Interior of Noble Evergreen Unisex Salon in Malur with emerald marble and gold lighting"
          width={1920}
          height={1280}
          className="size-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-veil" />

      <motion.div
        style={{ opacity: fade }}
        className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-28 pt-32 lg:px-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-xs font-medium uppercase tracking-[0.4em] text-gold"
        >
          Malur · Karnataka
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
        >
          Elevate Your Beauty.
          <span className="mt-2 block text-gradient-gold">Experience Luxury.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg"
        >
          Premium hair, skin & grooming services for men & women in Malur.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <LuxeButton href="#book" variant="gold" size="lg">
            <CalendarCheck className="size-5" />
            Book Appointment
          </LuxeButton>
          <LuxeButton
            href={waLink(`Hi ${SALON.short}, I'd like to book an appointment.`)}
            target="_blank"
            rel="noopener noreferrer"
            variant="glass"
            size="lg"
          >
            <MessageCircle className="size-5" />
            WhatsApp Us
          </LuxeButton>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 lg:grid-cols-4">
          {floatingCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 + index * 0.12 }}
              className="glass rounded-3xl p-5"
            >
              <p className="flex items-center gap-2 font-display text-xl text-white">
                {card.star ? <Star className="size-4 fill-gold text-gold" /> : null}
                {card.count ? <CountUp to={171} suffix="+" /> : card.title}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/70">{card.sub}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
