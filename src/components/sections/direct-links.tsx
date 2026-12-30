"use client";

import { PagedLinks, usePages } from "@/components/ui/paged-links";
import { StepButtons } from "@/components/ui/step-buttons";
import type { NavLink } from "@/types/navigation";

/** Panel of quick links, four at a time. */
export function DirectLinks({ title = "Direct links", links }: { title?: string; links: NavLink[] }) {
  const pages = usePages(links);

  return (
    <nav
      aria-label={title}
      className="overflow-hidden rounded-card border-b border-[#ccdae1] bg-[linear-gradient(117deg,#f6f9fa,#e7f0f4)] p-2.5 md:p-3.5"
    >
      <div className="mb-[13px] flex items-center justify-between gap-3 md:mb-[15px]">
        <h3 className="pt-1.5 text-[15px] font-bold leading-[1.1] tracking-[-0.041em] md:text-lg md:leading-[1.1]">
          {title}
        </h3>
        <StepButtons label={title} onStep={pages.step} atStart={pages.atStart} atEnd={pages.atEnd} />
      </div>
      <div className="min-h-[142px] lg:min-h-[68px]">
        <PagedLinks pages={pages} />
      </div>
    </nav>
  );
}
