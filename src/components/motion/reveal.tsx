"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Change speed and stagger here and every page follows. */
const ease = [0.22, 1, 0.36, 1] as const;
const transition = { duration: 0.75, ease };
const STAGGER = 0.12;
const viewport = { once: true, margin: "0px 0px -80px 0px" } as const;

// The negative insets leave room for card shadows once the wipe has finished.
const OPEN = "inset(-30px -30px -30px -30px)";

/**
 * - up, left, right: slide in
 * - zoom: grows into place, for small boxes
 * - tilt: stands up in 3D, for product and article cards
 * - unfold: photo opens from the bottom, for photo cards
 * - wipe: photo opens from left to right, for one large photo
 * - draw: a line draws itself
 * - none: does not move, but starts the animations inside it
 */
const variants = {
  up: { hidden: { opacity: 0, y: 36 }, visible: { opacity: 1, y: 0, transition } },
  left: { hidden: { opacity: 0, x: -48 }, visible: { opacity: 1, x: 0, transition } },
  right: { hidden: { opacity: 0, x: 48 }, visible: { opacity: 1, x: 0, transition } },
  zoom: { hidden: { opacity: 0, scale: 0.85 }, visible: { opacity: 1, scale: 1, transition } },
  tilt: {
    hidden: { opacity: 0, y: 70, rotateX: -32, scale: 0.94 },
    visible: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { duration: 0.95, ease } },
  },
  unfold: {
    hidden: { clipPath: "inset(100% -30px -30px -30px)", y: 40 },
    visible: { clipPath: OPEN, y: 0, transition: { duration: 1, ease } },
  },
  wipe: {
    hidden: { clipPath: "inset(-30px 100% -30px -30px)" },
    visible: { clipPath: OPEN, transition: { duration: 1.1, ease } },
  },
  draw: { hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.8, ease } } },
  none: { hidden: {}, visible: {} },
};

interface RevealProps {
  children?: ReactNode;
  from?: keyof typeof variants;
  className?: string;
}

/** Animates one block the first time it scrolls into view. */
export function Reveal({ children, from = "up", className }: RevealProps) {
  return (
    <m.div
      data-reveal=""
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants[from]}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  as?: "div" | "dl";
  className?: string;
  "aria-label"?: string;
  "aria-live"?: "polite";
}

/** Animates its RevealItem children one after another. Use it for card grids. */
export function RevealGroup({ as = "div", className, ...props }: RevealGroupProps) {
  const Tag = m[as];
  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: STAGGER } } }}
      className={cn("[perspective:1200px]", className)}
      {...props}
    />
  );
}

/** Must be inside a Reveal or RevealGroup, which starts it. */
export function RevealItem({ children, from = "up", className }: RevealProps) {
  return (
    <m.div data-reveal="" variants={variants[from]} className={cn(from === "draw" && "origin-left", className)}>
      {children}
    </m.div>
  );
}
