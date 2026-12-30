"use client";

import * as m from "motion/react-m";
import { Fragment } from "react";

const word = {
  hidden: { y: "115%", rotate: 5 },
  visible: (index: number) => ({
    y: "0%",
    rotate: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 + index * 0.07 },
  }),
};

/** Heading whose words rise one by one. Must be inside a Reveal, which starts it. */
export function AnimatedTitle({ text, className }: { text: string; className?: string }) {
  return (
    <h2 className={className}>
      {text.split(" ").map((part, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="-mb-[0.16em] -mr-[0.08em] inline-block overflow-hidden pb-[0.16em] pr-[0.08em] align-bottom">
            <m.span data-reveal="" custom={i} variants={word} className="inline-block origin-bottom-left">
              {part}
            </m.span>
          </span>
        </Fragment>
      ))}
    </h2>
  );
}
