"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Collapse } from "./collapse";
import { Icon } from "./icon";

interface AccordionProps {
  items: { title: string; content: ReactNode }[];
  /** Item that is open at first. */
  defaultOpen?: number | null;
  size?: "md" | "sm" | "list";
}

/** One item open at a time, with a smooth open and close. Reused for FAQs. */
export function Accordion({ items, defaultOpen = 0, size = "md" }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className={cn(size !== "sm" && "border-t border-line")}>
      {items.map((item, i) => {
        const active = open === i;
        return (
          <div key={item.title} className="relative border-b border-line">
            <h3
              className={cn(
                "font-bold",
                size === "md" && "text-[clamp(1.1rem,1.33vw,1.4rem)] tracking-[-0.02em]",
                size === "sm" && "text-base",
                size === "list" && "text-base leading-[1.4] tracking-[-0.016em] md:text-xl md:leading-[1.4]",
              )}
            >
              <button
                type="button"
                id={`${id}-button-${i}`}
                aria-expanded={active}
                aria-controls={`${id}-panel-${i}`}
                onClick={() => setOpen(active ? null : i)}
                className={cn(
                  "flex min-h-[3.75rem] w-full md:min-h-[4.05rem] items-center justify-between gap-4 text-left transition-colors duration-300 hover:text-brand-dark",
                  size === "md" && "py-3.5",
                  size === "sm" && "py-5 leading-[1.55]",
                  size === "list" && "py-5 md:py-2.5",
                  active && "text-brand-dark",
                )}
              >
                {item.title}
                <Icon
                  name="plus"
                  className={cn(
                    size !== "sm" && "text-brand",
                    "transition-transform duration-500 ease-out",
                    active && "rotate-[225deg]",
                  )}
                />
              </button>
            </h3>
            <Collapse open={active} id={`${id}-panel-${i}`} role="region" aria-labelledby={`${id}-button-${i}`}>
              <div
                className={cn(
                  "pb-5 transition duration-500 ease-out motion-reduce:duration-0",
                  active ? "translate-y-0 opacity-100 delay-100" : "-translate-y-3 opacity-0",
                )}
              >
                {item.content}
              </div>
            </Collapse>
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-[#990400] to-[#ff8a00] transition-transform duration-700 ease-out",
                active ? "scale-x-100" : "scale-x-0",
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
