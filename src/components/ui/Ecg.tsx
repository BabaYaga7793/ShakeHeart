"use client";

import { motion, useReducedMotion } from "motion/react";

/** Génère le tracé d'un électrocardiogramme stylisé (viewBox W x H). */
export function ecgPath(W: number, H: number, beats: number[], amp = 1) {
  const m = H / 2;
  const a = (H / 2 - 4) * amp;
  let d = `M0 ${m}`;
  for (const bx of beats) {
    const x = bx * W;
    d += ` L${x - 70} ${m}`;
    d += ` C${x - 62} ${m} ${x - 58} ${m - a * 0.16} ${x - 50} ${m - a * 0.16} C${x - 42} ${m - a * 0.16} ${x - 38} ${m} ${x - 30} ${m}`; // P
    d += ` L${x - 16} ${m}`;
    d += ` L${x - 10} ${m + a * 0.18}`; // Q
    d += ` L${x} ${m - a}`; // R
    d += ` L${x + 10} ${m + a * 0.55}`; // S
    d += ` L${x + 18} ${m}`;
    d += ` L${x + 40} ${m}`;
    d += ` C${x + 52} ${m} ${x + 58} ${m - a * 0.28} ${x + 72} ${m - a * 0.28} C${x + 86} ${m - a * 0.28} ${x + 92} ${m} ${x + 104} ${m}`; // T
  }
  d += ` L${W} ${m}`;
  return d;
}

/** Ligne ECG qui se dessine à l'apparition, avec une impulsion lumineuse qui court ensuite. */
export function EcgLine({
  className = "",
  beats = [0.3, 0.72],
  W = 1600,
  H = 160,
  stroke = "#FF8626",
  width = 3,
  delay = 0,
  duration = 2.2,
  pulse = true,
  inView = false,
}: {
  className?: string;
  beats?: number[];
  W?: number;
  H?: number;
  stroke?: string;
  width?: number;
  delay?: number;
  duration?: number;
  pulse?: boolean;
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const d = ecgPath(W, H, beats);
  const trigger = inView ? { whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true } } : { animate: { pathLength: 1, opacity: 1 } };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={className} aria-hidden fill="none">
      <motion.path
        d={d}
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? false : { pathLength: 0, opacity: 0.2 }}
        {...trigger}
        transition={{ duration, ease: [0.65, 0, 0.35, 1], delay }}
      />
      {pulse && !reduce && (
        <path d={d} stroke="white" strokeWidth={width + 1} strokeLinecap="round" vectorEffect="non-scaling-stroke" className="ecg-pulse" pathLength={1200} opacity={0.85} style={{ animationDelay: `${delay + duration}s`, mixBlendMode: "overlay" }} />
      )}
    </svg>
  );
}
