"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface ReadyListProps {
  label: string;
  items: string[];
  /** White card with an orange line on top, without the progress bar. */
  card?: boolean;
}

/** Box with items to tick off and a progress bar. */
export function ReadyList({ label, items, card }: ReadyListProps) {
  const [ready, setReady] = useState<string[]>([]);

  return (
    <fieldset
      className={cn(
        "rounded-card",
        card
          ? "border-t-[3px] border-[#c54217] bg-white px-[18px] pb-7 pt-2.5 shadow-[inset_0_0_0_1px_#d7dcdb] md:px-10"
          : "my-7 bg-sand p-[18px] md:p-8",
      )}
    >
      <legend className="sr-only">{label}</legend>
      {items.map((item) => (
        <label
          key={item}
          className={cn(
            "flex cursor-pointer items-center border-b border-[#cedde2]",
            card ? "gap-5 py-[17px] leading-normal" : "gap-3 py-3 leading-[1.48] text-charcoal",
          )}
        >
          <input
            type="checkbox"
            checked={ready.includes(item)}
            onChange={() => setReady(ready.includes(item) ? ready.filter((other) => other !== item) : [...ready, item])}
            className={cn("shrink-0 accent-brand", card ? "size-5" : "size-[18px]")}
          />
          {item}
        </label>
      ))}
      <p
        role="status"
        className={cn(
          "font-bold",
          card ? "mt-5 text-[14.5px] uppercase leading-[1.55] tracking-[0.095em]" : "mt-[18px] leading-[1.68]",
        )}
      >
        {ready.length} of {items.length} ready
      </p>
      {!card && (
        <span aria-hidden="true" className="mt-3 block h-2 overflow-hidden rounded-full bg-[#dfe3e4]">
          <span
            className="block h-full origin-left bg-brand transition-transform duration-500"
            style={{ transform: `scaleX(${ready.length / items.length})` }}
          />
        </span>
      )}
    </fieldset>
  );
}
