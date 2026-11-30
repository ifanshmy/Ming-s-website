"use client";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { spring, stagger } from "./presets";

type Props = {
  text: string;
  by?: "words" | "letters";
  delay?: number;
  once?: boolean;
  preset?: keyof typeof spring;
  className?: string;
  /** Rendered glued to the last word (e.g. the accent full stop) so it never wraps alone. */
  trail?: React.ReactNode;
  /** Extra class on every letter/word, with its index in --i (for staggered CSS animations). */
  unitClassName?: string;
};

/** Each word or letter rises in on its own spring. Screen readers get the plain text. */
export function SplitText({ text, by = "words", delay = 0, once = true, preset = "reveal", className = "", trail, unitClassName = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const y = by === "words" ? "0.35em" : "0.3em";
  const step = by === "words" ? stagger.word : stagger.letter;
  let i = 0;

  const unit = (content: string, key: string) => {
    const index = i++;
    return (
      <motion.span
        key={key}
        className={`su inline-block ${unitClassName}`}
        style={{ "--i": index } as React.CSSProperties}
        initial={reduce ? false : { opacity: 0, y }}
        animate={inView || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={{ ...spring[preset], delay: delay + index * step }}
      >
        {content}
      </motion.span>
    );
  };

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex flex-wrap gap-x-[0.25em]">
        {words.map((word, w) => (
          <span key={`w${w}`} className="inline-flex whitespace-nowrap">
            {by === "words" ? unit(word, `u${w}`) : [...word].map((ch, c) => unit(ch, `${w}-${c}`))}
            {w === words.length - 1 && trail}
          </span>
        ))}
      </span>
    </span>
  );
}
