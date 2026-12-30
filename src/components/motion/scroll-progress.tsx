"use client";

import { useScroll } from "motion/react";
import * as m from "motion/react-m";

/** Thin line under the header that shows how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="absolute inset-x-0 -bottom-0.5 h-[3px] origin-left bg-linear-to-r from-[#990400] to-[#ff8a00]"
    />
  );
}
