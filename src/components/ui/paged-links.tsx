"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useState } from "react";
import type { NavLink } from "@/types/navigation";
import { Icon } from "./icon";

const PAGE = 4;

const slide = {
  enter: (direction: number) => ({ x: `${direction * 12}%`, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: `${direction * -12}%`, opacity: 0 }),
};

/** Splits a list of links into pages of four. */
export function usePages(links: NavLink[]) {
  const [{ first, direction }, setPlace] = useState({ first: 0, direction: 1 });

  return {
    first,
    direction,
    visible: links.slice(first, first + PAGE),
    /** E.g. "1–4 / 18". */
    range: `${first + 1}–${Math.min(first + PAGE, links.length)} / ${links.length}`,
    atStart: first === 0,
    atEnd: first + PAGE >= links.length,
    step: (towards: 1 | -1) => setPlace({ first: first + towards * PAGE, direction: towards }),
    reset: () => setPlace({ first: 0, direction: 1 }),
  };
}

/** The four links of the current page. They slide sideways when the page changes. */
export function PagedLinks({ pages }: { pages: ReturnType<typeof usePages> }) {
  return (
    <AnimatePresence mode="wait" initial={false} custom={pages.direction}>
      <m.ul
        key={pages.first}
        custom={pages.direction}
        variants={slide}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="grid grid-cols-2 gap-1.5 md:gap-2.5 lg:grid-cols-4"
      >
        {pages.visible.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex h-full min-h-[68px] items-start justify-between gap-2 rounded-card border border-[#d8e1e6] bg-white px-2.5 py-2 text-[15px] font-bold leading-[1.26] tracking-[-0.02em] transition hover:border-brand hover:shadow-card md:items-center md:px-3.5 md:text-base md:leading-[1.26]"
            >
              <span className="min-w-0">
                {link.group && (
                  <small className="mb-[5px] block text-[10px] uppercase leading-[1.35] tracking-[0.05em] text-brand-dark">
                    {link.group}
                  </small>
                )}
                {link.label}
              </span>
              <Icon
                name="arrowRight"
                className="shrink-0 text-brand transition-transform group-hover:translate-x-1 max-md:hidden"
              />
            </Link>
          </li>
        ))}
      </m.ul>
    </AnimatePresence>
  );
}
