"use client";

import { useId, useState, type ReactNode } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Collapse } from "@/components/ui/collapse";
import { Icon } from "@/components/ui/icon";
import { textLinkClass } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";

interface FoldListProps {
  title: string;
  items: { title: string; content: ReactNode }[];
  /** Two columns, with a button to open everything. */
  columns?: boolean;
  /** Link beside the title. */
  children?: ReactNode;
}

/** Boxes that open and close on their own. Any number can be open. */
export function FoldList({ title, items, columns, children }: FoldListProps) {
  const [open, setOpen] = useState<number[]>([]);
  const id = useId();
  const allOpen = open.length === items.length;

  return (
    <>
      <SectionHeading title={title} bar align="center" className="mb-4">
        {children}
        {columns && (
          <button
            type="button"
            onClick={() => setOpen(allOpen ? [] : items.map((_, i) => i))}
            className={cn(textLinkClass, "mt-3.5")}
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        )}
      </SectionHeading>
      <div
        className={cn(
          "grid items-start gap-y-2 md:gap-y-2",
          columns && "md:grid-cols-2 md:gap-x-[4vw] md:gap-y-4 max-md:gap-y-4",
        )}
      >
        {items.map((item, i) => {
          const active = open.includes(i);
          return (
            <div key={item.title} className="rounded-card border border-[#dce0df] bg-white px-[18px]">
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`${id}-${i}`}
                  onClick={() => setOpen(active ? open.filter((n) => n !== i) : [...open, i])}
                  className="flex min-h-[67px] w-full items-center justify-between gap-3 text-left text-[17.3px] font-bold tracking-[-0.03em] transition-colors hover:text-brand-dark md:min-h-[70px] md:text-[19.2px]"
                >
                  {item.title}
                  <Icon
                    name="plus"
                    className={cn(
                      "size-[21px] text-brand transition-transform duration-500",
                      active && "rotate-[225deg]",
                    )}
                  />
                </button>
              </h3>
              <Collapse open={active} id={`${id}-${i}`}>
                <div className="pb-[18px]">{item.content}</div>
              </Collapse>
            </div>
          );
        })}
      </div>
    </>
  );
}
