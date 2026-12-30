"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Collapse } from "@/components/ui/collapse";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { DocumentFamily } from "@/lib/document-library";
import { hasPhrase } from "@/lib/search";

/** Families and model codes of a range, by machine type. Any number of types can be open. */
export function FamilyIndex({ families }: { families: DocumentFamily[] }) {
  const id = useId();
  const categories = [...new Set(families.map(({ category }) => category))];
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState([categories[0]]);
  const typed = query.trim();
  const found = families.filter(
    ({ name, models }) => !typed || [name, ...models.map(({ code }) => code)].some((text) => hasPhrase(text, typed)),
  );
  const allOpen = open.length === categories.length;

  return (
    <div className="mt-3">
      <input
        type="search"
        aria-label="Filter by family or model code"
        placeholder="Filter by family or model code"
        autoComplete="off"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="h-[49px] w-full rounded-[3px] border border-[#9ba4a7] bg-white px-3.5 text-base placeholder:text-body"
      />
      <div className="flex min-h-[52px] items-center justify-between gap-2.5 py-1">
        <p role="status" className="text-[13.8px] leading-[1.35] text-[#485158]">
          {found.length ? `${found.length} ${found.length === 1 ? "family" : "families"}` : "No matching families"}
        </p>
        {!typed && categories.length > 1 && (
          <button
            type="button"
            onClick={() => setOpen(allOpen ? [] : categories)}
            className="min-h-11 text-[15.2px] font-bold text-brand-dark hover:underline"
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        )}
      </div>
      {categories.map((category, i) => {
        const items = found.filter((family) => family.category === category);
        if (items.length === 0) return null;
        /** A search opens everything it finds. */
        const active = Boolean(typed) || open.includes(category);
        return (
          <div key={category} className="border-t border-[#cedde2] py-1">
            <h3>
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`${id}-${i}`}
                disabled={Boolean(typed)}
                onClick={() => setOpen(active ? open.filter((name) => name !== category) : [...open, category])}
                className="flex min-h-[46px] w-full items-center justify-between gap-4 text-left text-[17px] font-bold leading-[1.3] tracking-[-0.02em] transition-colors enabled:hover:text-brand-dark md:min-h-[49px] md:text-[19.36px]"
              >
                {category}
                <Icon
                  name="plus"
                  className={cn("text-brand transition-transform duration-500", active && "rotate-[225deg]")}
                />
              </button>
            </h3>
            <Collapse open={active} id={`${id}-${i}`}>
              <ul className="border-t border-[#cedde2]">
                {items.map(({ id, name, href, models }) => (
                  <li key={id} className="border-b border-[#cedde2]">
                    <Link href={href} className="group block py-[11px]">
                      <strong className="block leading-[1.4] tracking-[-0.016em] text-[#303b41] group-hover:text-brand-dark">
                        {name}
                      </strong>
                      <span className="mt-1.5 block text-sm leading-[1.5] text-[#555958]">
                        {models.map(({ code }) => code).join(" · ")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Collapse>
          </div>
        );
      })}
    </div>
  );
}
