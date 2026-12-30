"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import type { HeroSlide } from "@/data/home";

const ease = [0.76, 0, 0.24, 1] as const;
const duration = 1;

const photo = {
  // The new photo is cut open from the side it comes from.
  enter: (direction: number) => ({
    clipPath: direction > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)",
    zIndex: 1,
  }),
  center: { clipPath: "inset(0% 0% 0% 0%)", x: "0%", zIndex: 1, transition: { duration, ease } },
  // The old photo drifts away underneath.
  exit: (direction: number) => ({ x: `${direction * -14}%`, zIndex: 0, transition: { duration, ease } }),
};

interface HeroImageProps {
  slide: HeroSlide;
  /** 1 for next, -1 for previous, 0 before the first change. */
  direction: number;
}

export function HeroImage({ slide, direction }: HeroImageProps) {
  return (
    // `isolate` keeps the moving photos behind the headline.
    <div className="absolute inset-0 isolate">
      {/* The first photo is shown at once, so the page opens fast. */}
      <AnimatePresence initial={false} custom={direction}>
        <m.div
          key={slide.image}
          data-wipe=""
          custom={direction}
          variants={photo}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 overflow-hidden"
        >
          <m.div
            initial={{ scale: 1.18 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              preload={direction === 0}
              loading={direction === 0 ? undefined : "eager"}
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover md:object-[50%_58%]"
            />
          </m.div>
        </m.div>
      </AnimatePresence>

      {/* Glowing cutter line that travels with the edge of the new photo. */}
      {direction !== 0 && (
        <m.span
          key={`cut-${slide.image}`}
          aria-hidden="true"
          initial={{ x: direction > 0 ? "100%" : "0%", opacity: 1 }}
          animate={{ x: direction > 0 ? "0%" : "100%", opacity: [1, 1, 0] }}
          transition={{ duration, ease, opacity: { duration, times: [0, 0.85, 1] } }}
          className="pointer-events-none absolute inset-0 z-10 motion-reduce:hidden"
        >
          <span className="absolute inset-y-0 -left-0.5 w-1 bg-linear-to-b from-[#ff8a00] via-white to-[#ff3d00] shadow-[0_0_24px_6px_rgb(255_138_0/0.65)]" />
        </m.span>
      )}
    </div>
  );
}
