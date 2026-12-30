"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { StepButtons } from "@/components/ui/step-buttons";

interface LinkStripProps {
  eyebrow: string;
  title: string;
  items: { title: string; note: string; href: string; image: string }[];
}

/** Compact row of links that scrolls sideways when it does not fit. */
export function LinkStrip({ eyebrow, title, items }: LinkStripProps) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true, from: 1, to: items.length });

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const update = () => {
      const step = node.scrollWidth / items.length;
      setEdge({
        start: node.scrollLeft < 8,
        end: node.scrollLeft + node.clientWidth > node.scrollWidth - 8,
        from: Math.round(node.scrollLeft / step) + 1,
        to: Math.min(items.length, Math.max(1, Math.floor((node.scrollLeft + node.clientWidth + 12) / step))),
      });
    };
    update();
    node.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => {
      node.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [items.length]);

  const move = (step: number) =>
    track.current?.scrollBy({ left: step * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="border-b border-[#ccdae1] bg-[linear-gradient(117deg,#f6f9fa,#e7f0f4)] py-4 md:py-[1.8vw]">
      <div className="wrap">
        <SectionHeading
          size="compact"
          eyebrow={eyebrow}
          title={title}
          align="center"
          className="mb-[13px] max-md:[&>div:first-child]:w-full md:mb-[15px]"
          eyebrowClassName="mb-1.5! pt-[7px] leading-[1.35]! max-md:text-[10px]"
        >
          <div className="flex items-center gap-1.5">
            <span className="mr-2.5 max-md:hidden text-[0.69rem] font-bold tracking-[0.1em] text-[#41596b]">
              {edge.from}–{edge.to} / {items.length}
            </span>
            <StepButtons label={title} onStep={move} atStart={edge.start} atEnd={edge.end} />
          </div>
        </SectionHeading>
        <div ref={track} className="scrollbar-none -m-1.5 snap-x snap-mandatory overflow-x-auto p-1.5">
          <RevealGroup className="flex gap-2.5">
            {items.map((item) => (
              <RevealItem
                key={item.href}
                from="zoom"
                className="max-w-[calc(50%-5px)] min-w-[calc(50%-5px)] flex-1 sm:min-w-[calc(33.3%-7px)] lg:min-w-[calc(25%-7.5px)] snap-start scroll-ml-1.5"
              >
                <Link
                  href={item.href}
                  className="group flex h-full items-center rounded-card border border-[#d8e1e6] bg-white p-2.5 max-md:flex-col max-md:justify-start gap-2 md:gap-[11px] md:px-[13px] transition duration-300 hover:border-brand hover:shadow-card"
                >
                  <Image
                    src={item.image}
                    alt=""
                    width={164}
                    height={156}
                    className="h-20 w-[50px] md:w-[99px] shrink-0 rounded-lg object-contain"
                  />
                  <span className="min-w-0 max-md:w-full md:flex-1">
                    <strong className="block text-[15px] leading-[1.26] tracking-[-0.02em] md:text-base md:leading-[1.26]">
                      {item.title}
                    </strong>
                    <span className="mt-[5px] block text-[13px] leading-[1.36] text-body">{item.note}</span>
                  </span>
                  <Icon
                    name="arrowRight"
                    className="text-brand transition-transform max-md:hidden group-hover:translate-x-1"
                  />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
