"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useSearchParams } from "next/navigation";
import { Suspense, useRef, useState } from "react";
import type { View } from "@/components/product/view-toggle";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/search-input";
import { Select } from "@/components/ui/select";
import type { Resource } from "@/data/resources";
import { cn } from "@/lib/cn";
import { ResourceCard } from "./resource-card";

const PAGE = 5;
const views = [
  ["grid", "Grid"],
  ["list", "List"],
] as const;

interface LibraryProps {
  /** Name of the page, used in the search box. */
  name: string;
  items: Resource[];
  all?: string;
  groups?: string[];
}

function LibraryList({ name, items, all, groups = [], start = "" }: LibraryProps & { start?: string }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(start);
  const [view, setView] = useState<View>("grid");
  const [page, setPage] = useState(0);
  const top = useRef<HTMLDivElement>(null);

  /** A page with one item shows it as a wide row and needs no filter. */
  const single = items.length === 1;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = items.filter((item) => {
    const text = `${item.tag} ${item.title} ${item.text} ${item.group ?? ""}`.toLowerCase();
    return (!group || item.group === group) && words.every((word) => text.includes(word));
  });
  const pages = Math.ceil(found.length / PAGE);
  const visible = found.slice(page * PAGE, (page + 1) * PAGE);
  const asList = single || view === "list";

  const change = (update: () => void) => {
    update();
    setPage(0);
  };
  const turn = (step: 1 | -1) => {
    setPage(page + step);
    top.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={top}>
      <div className="mb-[22px] flex flex-wrap items-center gap-3 rounded-card border border-[#cedde2] bg-[#f0f4f5] px-3 py-[18px] md:flex-nowrap md:px-[18px]">
        <SearchInput
          label={`Search ${name}`}
          placeholder={`Search ${name}`}
          value={query}
          onChange={(event) => change(() => setQuery(event.target.value))}
          className="w-full min-w-0 md:flex-1 [&_input]:min-h-[51px] [&_input]:border-[#9ba4a7] [&_input]:pl-[42px] [&_svg]:left-[15px]"
        />
        {!single && all && (
          <Select
            aria-label={all}
            value={group}
            onChange={(event) => change(() => setGroup(event.target.value))}
            className="w-full md:w-[min(22vw,320px)] md:shrink-0 [&_select]:min-h-[51px] [&_select]:border-[#9ba4a7] [&_select]:text-base"
          >
            <option value="">{all}</option>
            {groups.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </Select>
        )}
        <span role="status" className="whitespace-nowrap text-[13.92px] leading-[1.55] text-[#485158] max-md:mr-auto">
          {found.length} {found.length === 1 ? "result" : "results"}
        </span>
        {!single && (
          <div role="group" aria-label="View" className="flex rounded bg-[#eceeec] p-0.5">
            {views.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={view === value}
                onClick={() => setView(value)}
                className={cn(
                  "flex h-11 items-center gap-[9px] rounded-[3px] px-[11px] text-sm font-bold transition-colors",
                  view === value ? "bg-charcoal text-white" : "text-[#485158] hover:text-ink",
                )}
              >
                <Icon name={value} className="size-3.5" /> {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {found.length ? (
        <ul
          className={cn(
            !asList && "grid gap-3.5 md:gap-[25px]",
            !asList && found.length > 1 && "sm:grid-cols-2",
            !asList && found.length > 2 && "lg:grid-cols-3",
            asList && "divide-y divide-[#d7dbdb] border-y border-[#d7dbdb]",
          )}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((item, i) => (
              <m.li
                key={`${view}-${item.href}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut", delay: i * 0.05 }}
              >
                <ResourceCard item={item} layout={single ? "wide" : view} large={found.length === 1} />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="py-8 text-center">
          <h3 className="mb-4 text-xl font-bold">No matches in this library</h3>
          <Button
            variant="outline"
            onClick={() =>
              change(() => {
                setQuery("");
                setGroup("");
              })
            }
          >
            Clear filters
          </Button>
        </div>
      )}

      {pages > 1 && (
        <nav
          aria-label="Pages"
          className="flex items-center justify-center gap-2 pt-[26px] md:gap-3.5 [&_button]:min-h-[43px] [&_button]:disabled:pointer-events-none [&_button]:disabled:opacity-45"
        >
          <Button variant="outline" disabled={page === 0} onClick={() => turn(-1)}>
            Previous
          </Button>
          <span aria-live="polite">
            {page + 1} / {pages}
          </span>
          <Button variant="outline" disabled={page === pages - 1} onClick={() => turn(1)}>
            Next
          </Button>
        </nav>
      )}
    </div>
  );
}

/** Reads the first filter from the address, e.g. `?group=processes`. */
function LibraryFromAddress(props: LibraryProps) {
  const wanted = useSearchParams().get("group") ?? "";
  const start = props.groups?.find((group) => group.toLowerCase().replaceAll(" ", "-") === wanted) ?? "";
  return <LibraryList key={start} {...props} start={start} />;
}

/** Cards with a search box, a filter, two views and pages of five. */
export function Library(props: LibraryProps) {
  return (
    <Suspense fallback={<LibraryList {...props} />}>
      <LibraryFromAddress {...props} />
    </Suspense>
  );
}
