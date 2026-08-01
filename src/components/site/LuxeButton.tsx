import { cva, type VariantProps } from "class-variance-authority";
import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

const luxeButton = cva(
  "relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-medium tracking-wide transition-colors duration-300 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        emerald:
          "bg-gradient-emerald text-primary-foreground shadow-[var(--shadow-luxe)] hover:brightness-110",
        gold: "bg-gradient-to-r from-gold-soft via-gold to-gold text-accent-foreground shadow-[var(--shadow-gold)] hover:brightness-105",
        outline:
          "border border-primary/30 bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
        glass: "glass text-foreground hover:bg-background/80",
        ghostGold: "border border-gold/50 text-gold hover:bg-gold/10",
      },
      size: {
        sm: "h-10 px-5",
        md: "h-12 px-7",
        lg: "h-14 px-9 text-base",
      },
    },
    defaultVariants: { variant: "emerald", size: "md" },
  },
);

type Ripple = { id: number; x: number; y: number };

export type LuxeButtonProps = HTMLMotionProps<"a"> &
  VariantProps<typeof luxeButton> & { magnetic?: boolean };

export function LuxeButton({
  className,
  variant,
  size,
  magnetic = true,
  children,
  ...props
}: LuxeButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      className={cn(luxeButton({ variant, size }), className)}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      onMouseMove={(event) => {
        if (!magnetic || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setOffset({
          x: ((event.clientX - (rect.left + rect.width / 2)) / rect.width) * 12,
          y: ((event.clientY - (rect.top + rect.height / 2)) / rect.height) * 10,
        });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      onPointerDown={(event) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const ripple = {
          id: Date.now(),
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        };
        setRipples((current) => [...current, ripple]);
        window.setTimeout(
          () => setRipples((current) => current.filter((item) => item.id !== ripple.id)),
          650,
        );
      }}
      {...props}
    >
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="pointer-events-none absolute rounded-full bg-background/40"
          style={{ left: ripple.x, top: ripple.y }}
          initial={{ width: 0, height: 0, opacity: 0.6, x: "-50%", y: "-50%" }}
          animate={{ width: 320, height: 320, opacity: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">{children as ReactNode}</span>
    </motion.a>
  );
}
