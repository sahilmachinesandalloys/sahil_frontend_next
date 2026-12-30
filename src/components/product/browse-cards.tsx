"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { SegmentedToggle } from "./segmented-toggle";
import type { View } from "./view-toggle";

interface BrowseCardsProps {
  items: { title: string; href: string; image: string; text?: string; cta?: string }[];
  /** Shows the item count and the grid and list buttons. */
  toggle?: boolean;
  columns?: 3 | 4;
  /** White photo area and an arrow beside the title. */
  arrow?: boolean;
}

/** Cards that lead to a division or category. */
export function BrowseCards({ items, toggle, columns = 3, arrow }: BrowseCardsProps) {
  const [view, setView] = useState<View>("grid");
  const list = view === "list";

  return (
    <>
      {toggle && (
        <div className="mb-2.5 flex items-center justify-between">
          <p className="text-sm text-body">{items.length} items</p>
          <SegmentedToggle view={view} onChange={setView} />
        </div>
      )}
      <RevealGroup
        key={view}
        className={cn(
          "grid gap-3.5",
          !list && (columns === 4 ? "grid-cols-2" : "sm:grid-cols-2"),
          !list && (columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"),
        )}
      >
        {items.map((item) => (
          <RevealItem key={item.href} from="tilt">
            <Link
              href={item.href}
              className={cn(
                "group flex h-full overflow-hidden rounded-card border border-[#cedde2] bg-white transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card",
                list ? "items-center" : "flex-col",
              )}
            >
              <span
                className={cn(
                  "relative block shrink-0",
                  columns === 3 && "border-b border-[#e2e6e7] bg-[#f5f6f5]",
                  list
                    ? "h-28 w-32 border-b-0! md:w-48"
                    : arrow
                      ? "h-[clamp(97px,11.45vw,202px)] w-full"
                      : columns === 4
                        ? "h-[clamp(6.5rem,10vw,9.2rem)] w-full"
                        : "h-[clamp(119px,10vw,176px)] w-full",
                )}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, 45vw"
                  className={cn(
                    "object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105",
                    columns === 3 && "p-[7px]",
                  )}
                />
              </span>
              <span
                className={cn(
                  columns === 3 ? "p-[15px] md:p-[1.4vw]" : "p-3 md:p-[17px]",
                  arrow ? "flex items-center justify-between gap-3" : "block",
                )}
              >
                <strong
                  className={cn(
                    "block text-balance group-hover:text-brand-dark",
                    columns === 3
                      ? "text-xl leading-[1.19] tracking-[-0.036em] md:text-[clamp(1.25rem,1.68vw,1.69rem)]"
                      : "text-[13px] leading-[1.27] tracking-[-0.025em] md:text-base md:leading-[1.27]",
                  )}
                >
                  {item.title}
                </strong>
                {item.text && <span className="mt-[11px] block leading-[1.61] text-body">{item.text}</span>}
                {arrow && <Icon name="arrowUpRight" className="text-brand-dark" />}
                {item.cta && (
                  <span className="mt-[11px] block pb-1.5 pt-2 text-sm font-bold leading-[1.32] text-[#ad370f]">
                    {item.cta}
                  </span>
                )}
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </>
  );
}
