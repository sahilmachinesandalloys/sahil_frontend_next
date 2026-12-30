"use client";

import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/search-input";
import { SectionHeading } from "@/components/ui/section-heading";
import { StepButtons } from "@/components/ui/step-buttons";
import { textLinkClass } from "@/components/ui/text-link";
import { compact } from "@/lib/site-search";
import type { ToolModel } from "@/types/catalogue";

const PAGE = 4;

interface ModelStripProps {
  title: string;
  models: ToolModel[];
  /** Text typed elsewhere on the page. Without it the strip has its own field. */
  query?: string;
  onClear?: () => void;
}

/** Every model with its photo, four at a time. */
export function ModelStrip({ title, models, query: shared, onClear }: ModelStripProps) {
  const [own, setOwn] = useState("");
  const query = shared ?? own;
  const [place, setPlace] = useState({ query, first: 0, direction: 1 });
  // A new search starts again at the first model.
  const { first, direction } = place.query === query ? place : { first: 0, direction: 1 };
  const found = models.filter(({ code, title: name, family }) =>
    compact(`${code} ${name} ${family}`).includes(compact(query)),
  );
  const visible = found.slice(first, first + PAGE);

  return (
    <section
      aria-label={title}
      className="border-b border-[#ccdae1] bg-[linear-gradient(117deg,#f6f9fa,#e7f0f4)] py-4 md:py-[1.8vw]"
    >
      <div className="wrap">
        <div className="mb-[13px] flex flex-wrap items-center gap-x-3 gap-y-2.5 md:mb-[15px]">
          <SectionHeading
            size="compact"
            eyebrow="Model search"
            title={title}
            className="flex-1 max-md:basis-full"
            eyebrowClassName="mb-1.5! pt-2 leading-[1.35]! max-md:text-[10px]"
          />
          {shared === undefined && (
            <SearchInput
              label="Type a model code or machine family"
              placeholder="Type a model code or machine family"
              value={own}
              onChange={(event) => setOwn(event.target.value)}
              className="min-w-0 max-w-[510px] flex-1"
            />
          )}
          <p
            role="status"
            className="text-[11px] font-bold uppercase leading-[1.35] tracking-[0.1em] text-[#41596b] max-md:sr-only"
          >
            {found.length ? `${first + 1}–${Math.min(first + PAGE, found.length)} / ${found.length}` : "0 results"}
          </p>
          <StepButtons
            label={title}
            atStart={first === 0}
            atEnd={first + PAGE >= found.length}
            onStep={(step) => setPlace({ query, first: first + step * PAGE, direction: step })}
          />
        </div>
        {visible.length > 0 ? (
          <m.ul
            key={`${query}-${first}`}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-1.5 md:gap-2.5 lg:grid-cols-4"
          >
            {visible.map(({ code, family, href, image }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full gap-2 rounded-card border border-[#d8e1e6] bg-white p-2.5 transition hover:border-brand hover:shadow-card max-md:flex-col md:min-h-[102px] md:items-center md:gap-[11px] md:px-3.5"
                >
                  <Image
                    src={image}
                    alt=""
                    width={198}
                    height={160}
                    className="h-20 w-full object-contain transition-transform duration-500 group-hover:scale-105 md:w-[clamp(50px,5.6vw,99px)]"
                  />
                  <span className="min-w-0 flex-1">
                    <small className="mb-[5px] block text-[10px] font-bold uppercase leading-[1.35] tracking-[0.05em] text-brand-dark">
                      {family}
                    </small>
                    <strong className="text-[15px] leading-[1.26] tracking-[-0.02em] md:text-base md:leading-[1.26]">
                      {code}
                    </strong>
                  </span>
                  <Icon
                    name="arrowRight"
                    className="text-brand transition-transform group-hover:translate-x-1 max-md:hidden"
                  />
                </Link>
              </li>
            ))}
          </m.ul>
        ) : (
          <p className="flex min-h-20 flex-wrap items-center gap-x-4 text-[15px] text-[#435968]">
            No match. Try a shorter name or clear the search.
            <button type="button" onClick={() => (onClear ? onClear() : setOwn(""))} className={textLinkClass}>
              Clear search
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
