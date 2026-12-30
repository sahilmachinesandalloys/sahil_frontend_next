"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";

interface PhotoStoryProps {
  eyebrow: string;
  title: string;
  /** Without photos the panel is lower and gets a "Next" button. */
  chapters: { title: string; text: string; image?: string; link?: NavLink }[];
}

/** A short story in chapters. Buttons change the photo and the text. */
export function PhotoStory({ eyebrow, title, chapters }: PhotoStoryProps) {
  const [current, setCurrent] = useState(0);
  const panelId = useId();
  const chapter = chapters[current];

  return (
    <section className="border-b border-[#ccdae1] py-4 md:py-[1.8vw]">
      <div className="wrap">
        <SectionHeading
          size="compact"
          eyebrow={eyebrow}
          title={title}
          align="center"
          className="mb-[13px] gap-y-3 md:mb-[18px]"
          eyebrowClassName="mb-1.5! pt-[7px] leading-[1.35]! max-md:text-[10px]"
        >
          <div role="group" aria-label={title} className="flex flex-wrap gap-1.5">
            {chapters.map((item, i) => (
              <button
                key={item.title}
                type="button"
                aria-pressed={i === current}
                aria-controls={panelId}
                onClick={() => setCurrent(i)}
                className={cn(
                  "min-h-11 rounded-sm border px-[11px] text-[13px] font-bold tracking-[-0.012em] transition-colors md:min-h-10 md:px-4 md:text-sm",
                  i === current
                    ? "border-[#07253c] bg-[#07253c] text-white"
                    : "border-[#c6d2d9] bg-white text-[#0e3551] hover:border-ink",
                )}
              >
                {item.title}
              </button>
            ))}
          </div>
        </SectionHeading>

        <div
          id={panelId}
          aria-live="polite"
          className={cn(
            "relative overflow-hidden rounded-card bg-[#07253c] text-white",
            chapter.image ? "md:h-[clamp(170px,11.45vw,202px)]" : "md:h-[clamp(130px,8.75vw,154px)]",
          )}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <m.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={cn(
                "flex h-full items-center gap-3 max-md:min-h-[147px] md:gap-7",
                chapter.image ? "max-md:px-[15px]" : "p-2.5 md:px-[26px]",
              )}
            >
              {chapter.image && (
                <div className="relative h-full w-[43%] shrink-0 max-md:hidden">
                  <Image src={chapter.image} alt="" fill sizes="43vw" className="object-cover" />
                </div>
              )}
              <strong
                aria-hidden="true"
                className="w-[26px] shrink-0 text-[27px] leading-none tracking-[-0.065em] text-[#ff915d] md:w-auto md:text-[clamp(50px,4.5vw,79.4px)] md:leading-none"
              >
                {String(current + 1).padStart(2, "0")}
              </strong>
              <div className="py-3.5 md:py-[21px] md:pr-[30px]">
                <h3 className="text-lg font-bold leading-[1.25] tracking-[-0.035em] md:text-[21px] md:leading-[1.25]">
                  {chapter.title}
                </h3>
                <p className="mt-[5px] text-[15px] leading-[1.42] text-[#d7e4ef]">{chapter.text}</p>
                {chapter.link && (
                  <Link
                    href={chapter.link.href}
                    className="mt-1.5 inline-flex min-h-11 items-center text-sm font-bold text-[#ffb78a] hover:underline"
                  >
                    Explore {chapter.link.label} →
                  </Link>
                )}
              </div>
              {!chapter.image && (
                <button
                  type="button"
                  onClick={() => setCurrent((current + 1) % chapters.length)}
                  className="ml-auto min-h-11 shrink-0 text-sm font-bold tracking-[-0.012em] hover:text-[#ffb78a] md:min-h-10"
                >
                  Next →
                </button>
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
