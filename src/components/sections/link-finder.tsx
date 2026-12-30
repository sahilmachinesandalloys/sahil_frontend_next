"use client";

import { useState } from "react";
import { PagedLinks, usePages } from "@/components/ui/paged-links";
import { SearchInput } from "@/components/ui/search-input";
import { SectionHeading } from "@/components/ui/section-heading";
import { StepButtons } from "@/components/ui/step-buttons";
import type { NavLink } from "@/types/navigation";

interface LinkFinderProps {
  eyebrow: string;
  title: string;
  /** Text inside the filter box. */
  placeholder: string;
  /** `words` are other names that find a link. */
  links: (NavLink & { words?: string })[];
}

/** Links with a filter box, four at a time. */
export function LinkFinder({ eyebrow, title, placeholder, links }: LinkFinderProps) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = links.filter(({ label, group = "", words: more = "" }) => {
    const text = `${label} ${group} ${more}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const pages = usePages(found);

  const search = (text: string) => {
    setQuery(text);
    pages.reset();
  };

  return (
    <section className="border-b border-[#ccdae1] bg-[linear-gradient(117deg,#f6f9fa,#e7f0f4)] py-4 md:py-[1.8vw]">
      <div className="wrap overflow-x-clip">
        <SectionHeading
          size="compact"
          eyebrow={eyebrow}
          title={title}
          align="center"
          className="mb-[13px] max-md:[&>div]:w-full md:mb-[15px]"
          eyebrowClassName="mb-1.5! pt-[7px] leading-[1.35]! max-md:text-[10px]"
        >
          <div className="flex w-full items-center gap-2.5 md:gap-3">
            <SearchInput
              label={placeholder}
              placeholder={placeholder}
              value={query}
              onChange={(event) => search(event.target.value)}
              className="min-w-0 flex-1 md:w-[min(29vw,510px)] md:flex-none [&_input]:min-h-11 [&_input]:pl-10 [&_svg]:left-3"
            />
            <span aria-live="polite" className="text-[11px] font-bold tracking-[0.1em] text-[#41596b] max-md:sr-only">
              {found.length ? pages.range : "0 RESULTS"}
            </span>
            <StepButtons label={title} onStep={pages.step} atStart={pages.atStart} atEnd={pages.atEnd} />
          </div>
        </SectionHeading>
        {found.length ? (
          <PagedLinks pages={pages} />
        ) : (
          <p className="flex min-h-[68px] flex-wrap items-center gap-x-4 text-[15px] text-[#41596b]">
            No match. Try a shorter name or clear the search.
            <button type="button" onClick={() => search("")} className="py-2 font-bold text-brand-dark hover:underline">
              Clear search
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
