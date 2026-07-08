"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

/** Counts up to a numeric target when scrolled into view. Robust for static
 *  snapshots / PDF export: the initial (and fallback) value is the FINAL
 *  number, and the animation uses timers (which fast-forward correctly during
 *  headless PDF capture) rather than requestAnimationFrame. Non-numeric values
 *  (e.g. "6+", "3.31") keep their prefix/suffix. */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const match = value.match(/^([^\d.]*)([\d.]+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const num = match ? parseFloat(match[2]) : NaN;
  const suffix = match?.[3] ?? "";
  const decimals = match?.[2].includes(".") ? match[2].split(".")[1].length : 0;

  const final = Number.isNaN(num) ? value : `${prefix}${num.toFixed(decimals)}${suffix}`;
  const [display, setDisplay] = useState(final);

  useEffect(() => {
    if (!inView || Number.isNaN(num)) return;
    const steps = 28;
    let i = 0;
    setDisplay(`${prefix}${(0).toFixed(decimals)}${suffix}`);
    const id = setInterval(() => {
      i += 1;
      const p = i / steps;
      const eased = 1 - Math.pow(1 - p, 3);
      if (i >= steps) {
        setDisplay(final);
        clearInterval(id);
      } else {
        setDisplay(`${prefix}${(num * eased).toFixed(decimals)}${suffix}`);
      }
    }, duration / steps);
    return () => clearInterval(id);
  }, [inView, num, decimals, duration, prefix, suffix, final]);

  return <span ref={ref}>{display}</span>;
}
