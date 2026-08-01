import * as Icons from "lucide-react";

import { Reveal, SectionHeading } from "./Reveal";
import { WHY_US } from "@/lib/salon";

export function WhyChooseUs() {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A salon experience built on trust and craft"
          subtitle="Everything we do is designed around your comfort — from spotless hygiene standards to the products we choose for your hair and skin."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item, index) => {
            const Icon = (Icons[item.icon as keyof typeof Icons] ??
              Icons.Sparkles) as Icons.LucideIcon;
            return (
              <Reveal key={item.title} delay={index * 0.07}>
                <article className="group hover-lift glass h-full rounded-3xl p-7">
                  <span className="grid size-14 place-items-center rounded-2xl bg-gradient-emerald text-primary-foreground transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
