"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type ReactNode } from "react";

/** Moves a photo slightly slower than the page. Put it inside a box with `relative overflow-hidden`. */
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <div ref={ref} className="absolute inset-0">
      <m.div style={{ y }} className="absolute inset-x-0 -inset-y-[10%] motion-reduce:transform-none!">
        {children}
      </m.div>
    </div>
  );
}
