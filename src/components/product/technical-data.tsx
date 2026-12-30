"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { ReviewTag } from "@/components/ui/review-tag";
import { SearchInput } from "@/components/ui/search-input";
import { SectionHeading } from "@/components/ui/section-heading";
import { matches } from "@/lib/search";
import { splitUnit } from "@/lib/specs";
import type { Spec } from "@/types/catalogue";

const cell =
  "px-2 py-[11px] text-left text-sm leading-[1.42] md:px-[17px] md:py-[15px] md:text-[15px] md:leading-[1.5]";

/** Searchable specifications of a family with one model. Takes the place of the model comparison. */
export function TechnicalData({ specs }: { specs: Spec[] }) {
  const [query, setQuery] = useState("");
  const search = query.trim();
  const rows = specs.filter(({ label, value }) => !search || matches(`${label} ${value}`, search));

  return (
    <section id="compare-family" className="section-y">
      <div className="wrap">
        <SectionHeading title="Technical data" bar className="mb-4" />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <SearchInput
            label="Find a specification or value"
            placeholder="Find a specification or value"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full md:w-[445px]"
          />
          <button
            type="button"
            disabled={!query}
            onClick={() => setQuery("")}
            className="min-h-11 text-sm font-bold text-brand-dark hover:underline disabled:text-[#6a7276] disabled:no-underline"
          >
            Reset filters
          </button>
        </div>
        <p role="status" className="mb-2 mt-3 text-sm font-semibold leading-[1.45] text-[#475459]">
          {rows.length > 0
            ? `${rows.length} of ${specs.length} rows`
            : "No matching rows. Reset the filters to show all."}
        </p>
        <Reveal className="max-h-[min(68vh,705px)] overflow-auto rounded-card border border-[#cfd6d7] bg-white">
          <table tabIndex={0} aria-label="Technical data" className="w-full table-fixed">
            <thead className="sticky top-0 bg-[#1c2325] text-white">
              <tr>
                <th scope="col" className={`${cell} w-[34%] md:w-[33%]`}>
                  Parameter
                </th>
                <th scope="col" className={cell}>
                  Unit
                </th>
                <th scope="col" className={cell}>
                  Specification
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dfe4e4] text-[#1c2428]">
              {rows.map((spec) => {
                const { value, unit } = splitUnit(spec.value);
                return (
                  <tr key={spec.label} className="even:bg-[#fafbf9]">
                    <th scope="row" className={`${cell} bg-[#f3f5f4] text-[#384446]`}>
                      {spec.label}
                    </th>
                    <td className={cell}>{unit || "—"}</td>
                    <td className={cell}>
                      {value} {spec.review && <ReviewTag />}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Reveal>
        <p className="mt-3 text-sm leading-normal text-body">
          Preview specifications. Confirm the selected configuration with Sahil Engineering.
        </p>
      </div>
    </section>
  );
}
