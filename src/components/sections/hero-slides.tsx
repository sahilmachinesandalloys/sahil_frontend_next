"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import type { HeroSlide } from "@/data/category-content";
import { cn } from "@/lib/cn";

/** Banner photos with the machine name and two arrows. */
export function HeroSlides({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const { label, href } = slides[index];
  const move = (step: number) => setIndex((index + step + slides.length) % slides.length);
  const arrow =
    "grid size-[41px] place-items-center rounded-full border border-white/70 bg-[#0f1a2088] hover:bg-white hover:text-ink";

  return (
    <>
      <div className="relative -z-20 h-[60vw] motion-safe:animate-rise md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[65%]">
        {slides.map((slide, i) => (
          <Image
            key={slide.href}
            src={slide.image}
            alt={i === index ? `${slide.label} on the workshop floor` : ""}
            fill
            preload={i === 0}
            sizes="(min-width: 768px) 65vw, 100vw"
            className={cn(
              "object-cover object-[50%_58%] transition-opacity duration-700",
              i === index ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 top-[calc(60vw-53px)] z-10 md:bottom-[34px] md:top-auto">
        <div className="wrap flex items-center justify-end gap-5">
          <p aria-live="polite" className="flex items-center gap-[18px] text-sm font-bold">
            <span className="flex gap-2 text-xs">
              0{index + 1} <span className="text-[#ff8154]">/</span> 0{slides.length}
            </span>
            <Link href={href} className="flex min-h-8 items-center gap-2 hover:underline">
              {label} <Icon name="arrowUpRight" className="size-[18px]" />
            </Link>
          </p>
          <span className="flex gap-1.5">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={arrow}>
              <Icon name="arrowLeft" className="size-[18px]" />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)} className={arrow}>
              <Icon name="arrowRight" className="size-[18px]" />
            </button>
          </span>
        </div>
      </div>
    </>
  );
}
