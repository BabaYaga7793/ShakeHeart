"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Apparition au scroll, douce. */
export function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }: { children: React.ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "section" | "p" }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </M>
  );
}

const word: Variants = {
  hidden: { y: "108%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 0.9, ease, delay: i } }),
};

/** Titre révélé mot par mot avec masque typographique. Les mots listés dans `accent` passent en orange. */
export function WordReveal({
  text,
  className = "",
  accent = [],
  as = "h2",
  delay = 0,
  immediate = false,
  accentClass = "text-orange",
}: {
  text: string;
  className?: string;
  accent?: string[];
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  immediate?: boolean;
  accentClass?: string;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const lines = text.split("\n");
  let i = 0;
  return (
    <Tag
      className={className}
      aria-label={text.replace(/\n/g, " ")}
      initial={reduce ? false : "hidden"}
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.2 } })}
    >
      {lines.map((line, li) => {
        const words = line.split(" ");
        return (
          <span key={li} className="block" aria-hidden>
            {words.map((w, wi) => {
              const idx = i++;
              const isAccent = accent.includes(w.replace(/[.,!?;:]/g, ""));
              return (
                <span key={wi}>
                  <span className="mask-word">
                    <motion.span className={`inline-block ${isAccent ? accentClass : ""}`} variants={word} custom={delay + idx * 0.06}>
                      {w}
                    </motion.span>
                  </span>
                  {wi < words.length - 1 ? " " : ""}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
