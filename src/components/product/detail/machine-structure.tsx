"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import type { ProductDetail } from "@/data/product-details";
import { cn } from "@/lib/cn";
import { DetailSection } from "./detail-section";

/** Photo with numbers. A number and its text light up together. */
export function MachineStructure({ structure }: { structure: ProductDetail["structure"] }) {
  const { title, image, imageAlt, caption, parts } = structure;
  const [active, setActive] = useState(0);

  return (
    <DetailSection id="construction" eyebrow="Machine construction" title={title}>
      <div className="grid items-center gap-[22px] md:grid-cols-2 md:gap-[52px]">
        <Reveal from="left">
          <figure className="overflow-hidden rounded-card">
            <div className="relative aspect-[4/3] bg-[#0d2637]">
              <Image src={image} alt={imageAlt} fill sizes="(min-width: 768px) 46vw, 92vw" className="object-contain" />
              {parts.map((part, i) => (
                <button
                  key={part.title}
                  type="button"
                  aria-label={`${i + 1}: ${part.title}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  style={{ left: `${part.x}%`, top: `${part.y}%` }}
                  className={cn(
                    "absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white text-sm font-bold shadow-card transition duration-300 hover:scale-110 md:size-[38px] md:text-base",
                    i === active ? "scale-110 bg-[#bf3409] text-white" : "bg-white text-ink",
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <figcaption className="border-l-[3px] border-[#d54c14] bg-[#f1f5f6] px-3.5 py-2.5 text-sm leading-normal">
              <strong>{caption.model}</strong> {caption.text}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal from="right">
          <ol className="grid gap-1.5">
            {parts.map((part, i) => (
              <li
                key={part.title}
                className={cn(
                  "border-l-[3px] px-[13px] py-3 transition-colors duration-300 md:py-[15px] md:pl-[18px] md:pr-[15px]",
                  i === active ? "border-[#ce400c] bg-[#f1f5f7]" : "border-[#d8e3e9]",
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    className="flex min-h-7 items-baseline gap-3 text-left text-lg font-bold leading-[1.22] tracking-[-0.026em] hover:text-brand-dark md:text-[21px] md:leading-[1.22]"
                  >
                    <span className="text-sm text-[#ba340b]">0{i + 1}</span>
                    {part.title}
                  </button>
                </h3>
                <p className="mt-2.5 text-pretty text-[15px] leading-[1.52] text-[#3a5264] md:text-base md:leading-[1.52]">
                  {part.text}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </DetailSection>
  );
}
