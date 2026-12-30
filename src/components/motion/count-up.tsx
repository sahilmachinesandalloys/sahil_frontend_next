"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const DURATION = 1400;

/** Counts up to the number inside `value`, for example "5,000+". Screen readers get the final value. */
export function CountUp({ value, from = 0 }: { value: string; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    const match = value.match(/[\d,]+/);
    if (!node || !match || !inView || reduced) return;

    const target = Number(match[0].replaceAll(",", ""));
    const grouped = match[0].includes(",");
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / DURATION, 1);
      const eased = 1 - (1 - progress) ** 3;
      const current = Math.round(from + (target - from) * eased);
      node.textContent = value.replace(match[0], grouped ? current.toLocaleString("en-IN") : String(current));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      node.textContent = value;
    };
  }, [value, from, inView, reduced]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </>
  );
}
