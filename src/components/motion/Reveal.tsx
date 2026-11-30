"use client";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { spring } from "./presets";

type Props = {
  children: React.ReactNode;
  delay?: number;
  distance?: string;
  once?: boolean;
  className?: string;
  as?: "div" | "li";
};

/** A whole block rises in when it enters the viewport. */
export function Reveal({ children, delay = 0, distance = "1.25rem", once = true, className = "", as = "div" }: Props) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const inView = useInView(ref, { once, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  // Reduced motion: no fade, no rise - content is simply there.
  const hidden = reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: distance };
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      ref={ref}
      className={className}
      initial={hidden}
      animate={inView ? { opacity: 1, y: 0 } : hidden}
      transition={{ ...spring.reveal, delay }}
    >
      {children}
    </Tag>
  );
}
