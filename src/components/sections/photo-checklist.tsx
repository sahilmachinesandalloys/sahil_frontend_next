"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { Ruler } from "./ruler";

const tones = {
  orange: { title: "text-[#b73b0f]", track: "bg-[#ffede2]", bar: "bg-brand" },
  blue: { title: "text-azure", track: "bg-[#e6f2fc]", bar: "bg-azure" },
  green: { title: "text-[#006763]", track: "bg-[#e1f4f0]", bar: "bg-[#006763]" },
} as const;

interface PhotoChecklistProps {
  title?: string;
  image: string;
  items: string[];
  tone?: keyof typeof tones;
  /** Shows the list on the left of the photo. */
  left?: boolean;
  /** Photo on the left half, the dark colour of the tone on the right. */
  split?: boolean;
  /** Pale orange edge behind the photo. */
  shadow?: boolean;
  /** Ruler marks along the bottom. */
  ruler?: boolean;
  /** Lower photo. */
  low?: boolean;
  className?: string;
}

/** Banner photo with a short list to tick off. */
export function PhotoChecklist({
  title = "Plan your visit",
  image,
  items,
  tone = "orange",
  left,
  split,
  shadow,
  ruler,
  low,
  className,
}: PhotoChecklistProps) {
  const [ready, setReady] = useState<string[]>([]);
  const colours = tones[tone];

  return (
    <div
      className={cn(
        "relative flex min-h-[253px] items-center overflow-hidden rounded-card p-3.5 md:p-5",
        low ? "md:min-h-[clamp(253px,16.84vw,297px)]" : "md:min-h-[clamp(253px,18.5vw,326px)]",
        left ? "justify-start pl-[18px]" : "justify-end",
        split && (tone === "green" ? "bg-[#004c50]" : "bg-[#0a428f]"),
        shadow && "shadow-[6px_6px_0_rgb(182_74_25/0.12)]",
        className,
      )}
    >
      <span className={cn("absolute inset-y-0 left-0", split ? "w-[46%]" : "w-full")}>
        <Image
          src={image}
          alt=""
          fill
          preload
          sizes={split ? "(min-width: 768px) 20vw, 43vw" : "(min-width: 768px) 43vw, 92vw"}
          className="object-cover"
        />
      </span>
      <fieldset className="relative w-[79%] rounded-card bg-white p-[18px] text-ink shadow-[0_8px_24px_rgb(8_20_41/0.17)] md:w-[min(17.8vw,314px)] md:min-w-[230px] md:p-6">
        <legend
          className={cn(
            "float-left mb-3 w-full text-[11px] font-bold uppercase leading-[1.45] tracking-[0.12em]",
            colours.title,
          )}
        >
          {title}
        </legend>
        {items.map((item) => (
          <label
            key={item}
            className="clear-both flex cursor-pointer items-center gap-3 border-t border-[#cedde2] py-[9px] text-[15px] font-bold leading-[1.3] md:py-[11px]"
          >
            <input
              type="checkbox"
              checked={ready.includes(item)}
              onChange={() =>
                setReady(ready.includes(item) ? ready.filter((other) => other !== item) : [...ready, item])
              }
              className={cn(
                "size-[18px]",
                { orange: "accent-brand", blue: "accent-azure", green: "accent-[#006763]" }[tone],
              )}
            />
            {item}
          </label>
        ))}
        <p role="status" className="mt-3.5 text-[13px] leading-[1.55] text-[#425665]">
          {ready.length} of {items.length} ready
        </p>
        <span aria-hidden="true" className={cn("mt-1.5 block h-[5px] overflow-hidden rounded-full", colours.track)}>
          <span
            className={cn("block h-full origin-left transition-transform duration-500", colours.bar)}
            style={{ transform: `scaleX(${ready.length / items.length})` }}
          />
        </span>
      </fieldset>
      {ruler && <Ruler />}
    </div>
  );
}
