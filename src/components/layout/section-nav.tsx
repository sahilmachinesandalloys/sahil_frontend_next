"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { openTab } from "@/lib/tabs";

export interface SectionNavItem {
  label: string;
  /** Id of a section on the page. */
  section?: string;
  /** Id of a tab to open. */
  tab?: string;
}

/** Bar under the page banner that jumps to parts of the page. */
export function SectionNav({ items, light }: { items: SectionNavItem[]; light?: boolean }) {
  const [current, setCurrent] = useState(items[0].label);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries.find((entry) => entry.isIntersecting);
        const item = seen && items.find((i) => i.section === seen.target.id);
        if (item) setCurrent(item.label);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((item) => {
      const node = item.section && document.getElementById(item.section);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className={light ? "border-b border-[#cedde2] bg-white text-[#333d3f]" : "bg-navy text-white"}
    >
      <div
        className={cn(
          "wrap scrollbar-none flex overflow-x-auto",
          light ? "gap-5 md:gap-11" : "gap-4 lg:justify-between",
        )}
      >
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-current={item.label === current ? "location" : undefined}
            onClick={() => {
              setCurrent(item.label);
              if (item.tab) openTab(item.tab);
              else if (item.section) document.getElementById(item.section)?.scrollIntoView({ behavior: "smooth" });
            }}
            className={cn(
              "relative flex shrink-0 items-center gap-2 after:absolute after:inset-x-0 after:h-[3px] after:origin-left after:bg-brand-bright after:transition-transform after:duration-500 focus-visible:-outline-offset-2",
              light
                ? "min-h-[3.2rem] text-[0.94rem] font-semibold after:bottom-0 hover:text-brand-dark"
                : "min-h-[2.95rem] text-sm font-bold after:bottom-0.5 hover:text-brand-soft",
              !light && item.label === current ? "after:scale-x-100" : "after:scale-x-0",
            )}
          >
            {item.label}
            {light && <Icon name="chevronDown" className="size-3.5 text-brand" />}
          </button>
        ))}
      </div>
    </nav>
  );
}
