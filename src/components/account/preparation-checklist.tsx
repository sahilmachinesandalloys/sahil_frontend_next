"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DialogButton } from "@/components/ui/dialog-button";
import type { NavLink } from "@/types/navigation";

interface PreparationChecklistProps {
  /** Title of the review dialog. */
  dashboard: string;
  title: string;
  items: string[];
  enquiry: NavLink;
}

/** Things to prepare before an enquiry, with a progress bar and a list to review. */
export function PreparationChecklist({ dashboard, title, items, enquiry }: PreparationChecklistProps) {
  const [ready, setReady] = useState<string[]>([]);

  return (
    <div className="rounded-card border border-[#cedde2] bg-[#f0f5f7] p-4 md:p-6">
      <p role="status" className="text-[11.5px] font-bold uppercase leading-[1.5] tracking-[0.128em] text-brand-dark">
        {ready.length} / {items.length} prepared
      </p>
      <span aria-hidden="true" className="mt-3 block h-[9px] overflow-hidden rounded-full bg-[#d3dde2]">
        <span
          className="block h-full origin-left bg-linear-to-r from-[#990400] to-[#ff8a00] transition-transform duration-500"
          style={{ transform: `scaleX(${ready.length / items.length})` }}
        />
      </span>
      <fieldset className="mt-4">
        <legend className="mb-[18px] text-[23px] font-bold leading-[1.22] tracking-[-0.035em]">{title}</legend>
        <div className="grid gap-[17px]">
          {items.map((item) => (
            <label
              key={item}
              className="flex min-h-[47px] cursor-pointer items-center gap-3 rounded-card border border-transparent bg-white px-3 py-2.5 text-[15px] leading-[1.55] transition-colors hover:border-[#cedde2] has-checked:border-brand has-checked:bg-[#fff3ee]"
            >
              <input
                type="checkbox"
                checked={ready.includes(item)}
                onChange={() =>
                  setReady(ready.includes(item) ? ready.filter((other) => other !== item) : [...ready, item])
                }
                className="size-[19px] shrink-0 accent-brand"
              />
              {item}
            </label>
          ))}
        </div>
      </fieldset>
      <p className="mb-3.5 mt-[18px] text-sm leading-[1.72] text-[#526576]">
        This checklist resets when you leave. No account data is connected.
      </p>
      <DialogButton label="Review checklist" variant="navy" title={dashboard} tone="navy" size="md">
        <div className="p-5 md:p-6">
          <h3 className="mb-3.5 text-[24px] font-bold leading-[1.1] tracking-[-0.04em] md:mt-2 md:text-[32px]">
            Your preparation list
          </h3>
          <ul className="grid gap-3.5 text-[15px] leading-[1.5] text-[#456373]">
            {items.map((item) => (
              <li key={item}>
                <strong className={ready.includes(item) ? "text-[#0b6b52]" : "font-normal"}>
                  {ready.includes(item) ? "Ready" : "To prepare"}
                </strong>{" "}
                · {item}
              </li>
            ))}
          </ul>
          <Button href={enquiry.href} iconAfter="arrowRight" className="mt-5">
            {enquiry.label}
          </Button>
        </div>
      </DialogButton>
    </div>
  );
}
