"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";
import { toggleClass } from "@/components/product/view-toggle";
import { DirectLinks } from "@/components/sections/direct-links";
import { Button } from "@/components/ui/button";
import { Collapse } from "@/components/ui/collapse";
import { SearchInput } from "@/components/ui/search-input";
import type { IndustryCardData } from "@/lib/industries";
import { cn } from "@/lib/cn";
import { IndustryCard } from "./industry-card";

const ALL = "All industries";

const toWords = (text: string) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

interface IndustryExplorerProps {
  industries: IndustryCardData[];
  groups: string[];
}

/** Search, quick links, group filter and the industry cards. */
export function IndustryExplorer({ industries, groups }: IndustryExplorerProps) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(ALL);
  const box = useRef<HTMLDivElement>(null);

  const words = toWords(query);
  const found = industries
    .map((industry, i) => ({ industry, number: i + 1 }))
    .filter(
      ({ industry }) =>
        (group === ALL || industry.group === group) && words.every((word) => industry.keywords.includes(word)),
    );

  const clear = () => {
    setQuery("");
    setGroup(ALL);
    box.current?.querySelector("input")?.focus();
  };

  return (
    <>
      <div ref={box}>
        <SearchInput
          label="Search by industry, component or machine"
          placeholder="Search by industry, component or machine"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="max-w-[660px] [&_input]:min-h-[50px]"
        />
      </div>

      {/* The quick links step aside while someone is searching. */}
      <Collapse open={words.length === 0}>
        <div className="pt-[15px]">
          <DirectLinks links={industries.map(({ name, href }) => ({ label: name, href }))} />
        </div>
      </Collapse>

      <div role="group" aria-label="Industry groups" className="mb-3.5 mt-6 flex flex-wrap gap-1.5 md:gap-[5px]">
        {[ALL, ...groups].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={group === name}
            onClick={() => setGroup(name)}
            className={cn(
              "min-h-11 rounded-xs border px-2.5 text-[13.44px] font-bold transition-colors md:px-4 md:text-sm",
              toggleClass(group === name),
            )}
          >
            {name}
          </button>
        ))}
      </div>

      <p role="status" className="mb-[18px] text-sm leading-[1.55] text-[#526576]">
        {found.length
          ? `${found.length} ${found.length === 1 ? "industry" : "industries"}`
          : "No matching industries. Try a broader term or clear your filters."}
      </p>

      <ul className="grid gap-3 sm:grid-cols-2 md:gap-[22px] lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {found.map(({ industry, number }) => (
            <m.li
              key={industry.href}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: ((number - 1) % 3) * 0.06 }}
            >
              <IndustryCard industry={industry} number={number} />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      {found.length === 0 && (
        <Button variant="outline" onClick={clear}>
          Clear filters
        </Button>
      )}
    </>
  );
}
