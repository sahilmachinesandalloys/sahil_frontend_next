"use client";

import { useRef, useState } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SegmentedToggle } from "@/components/product/segmented-toggle";
import type { View } from "@/components/product/view-toggle";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { textLinkClass } from "@/components/ui/text-link";
import type { AccessoryListing } from "@/lib/accessories";
import { cn } from "@/lib/cn";
import { findEntries } from "@/lib/site-search";
import { AccessoryCard } from "./accessory-card";

const MORE = 12;

/** Group boxes, and below them the accessories with a search field and two views. */
export function AccessoryCatalogue({ accessories, groups }: { accessories: AccessoryListing[]; groups: string[] }) {
  const [group, setGroup] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(MORE);
  const [view, setView] = useState<View>("grid");
  const list = useRef<HTMLUListElement>(null);

  const matches = new Set(
    findEntries(
      accessories.map(({ name, aliases, href }) => ({ group: "Resources", title: name, text: "", aliases, href })),
      query,
    ).map(({ href }) => href),
  );
  const found = accessories.filter((item) => (!group || item.group === group) && matches.has(item.href));
  const visible = found.slice(0, limit);

  const show = (nextGroup: string | null, nextQuery: string) => {
    setGroup(nextGroup);
    setQuery(nextQuery);
    setLimit(MORE);
  };

  return (
    <>
      <section id="groups" className="section-y scroll-mt-20">
        <div className="wrap">
          <SectionHeading bar title="Technology groups" className="mb-4" />
          <RevealGroup className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {groups.map((name) => {
              const count = accessories.filter((item) => item.group === name).length;
              return (
                <RevealItem key={name}>
                  <button
                    type="button"
                    aria-pressed={group === name}
                    onClick={() => {
                      show(name, "");
                      document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={cn(
                      "flex h-full min-h-[101px] w-full flex-col justify-between gap-3 rounded-card border bg-white p-3.5 text-left text-[14.4px] leading-[1.34] transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-card md:min-h-[104px] md:justify-start md:p-6 md:text-base md:leading-[1.34]",
                      group === name ? "border-brand shadow-[inset_0_-3px_0_var(--color-brand)]" : "border-[#d9deda]",
                    )}
                  >
                    <strong>{name}</strong>
                    <small className="text-sm leading-normal text-[#555958]">
                      {count} {count === 1 ? "item" : "items"}
                    </small>
                  </button>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <section id="catalogue" className="section-y scroll-mt-20 bg-[#f0f5f8]">
        <div className="wrap">
          <SectionHeading bar title="Accessory catalogue" align="center" className="mb-4">
            <button type="button" onClick={() => show(null, "")} className={textLinkClass}>
              Show all {accessories.length}
            </button>
          </SectionHeading>
          <label className="flex items-center gap-2.5 rounded-card border border-[#adbdc9] bg-white px-3 transition-colors focus-within:border-ink md:px-[19px]">
            <Icon name="search" className="size-5 text-[#496374]" />
            <input
              type="search"
              aria-label="Search accessories"
              maxLength={100}
              placeholder="Search ATC, DRO, rotary table or probe"
              value={query}
              onChange={(event) => show(group, event.target.value)}
              className="min-h-[57px] min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-body [&::-webkit-search-cancel-button]:hidden"
            />
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => show(group, "")}
              className="grid size-10 shrink-0 place-items-center hover:text-brand"
            >
              <Icon name="close" />
            </button>
          </label>
          <p
            role="status"
            className="mb-5 mt-6 text-base leading-[1.61] text-[#555958] md:text-[17px] md:leading-[1.61]"
          >
            {group ?? "All groups"} · {visible.length} of {found.length} {found.length === 1 ? "item" : "items"}
          </p>
          {found.length > 2 && (
            <div className="mb-2.5 flex items-center justify-between text-sm text-[#566267]">
              {visible.length} items
              <SegmentedToggle view={view} onChange={setView} />
            </div>
          )}
          {found.length > 0 ? (
            <ul
              ref={list}
              key={`${group}-${view}`}
              className={cn(
                "grid motion-safe:animate-rise",
                view === "list" && found.length > 2 ? "gap-[9px]" : "gap-3.5 sm:grid-cols-2 lg:grid-cols-3",
              )}
            >
              {visible.map((item) => (
                <li key={item.href}>
                  <AccessoryCard accessory={item} list={view === "list" && found.length > 2} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-card border border-[#cedde2] bg-white p-5 text-body">
              No matching product. Check the name, clear the filter or ask Engineering.
            </p>
          )}
          {found.length > limit && (
            <Button
              variant="outline"
              className="mx-auto mt-8 flex! border-charcoal!"
              onClick={() => {
                setLimit(limit + MORE);
                // Moves the keyboard to the first new accessory.
                requestAnimationFrame(() => list.current?.querySelectorAll("a")[limit]?.focus({ preventScroll: true }));
              }}
            >
              Load more
            </Button>
          )}
        </div>
      </section>
    </>
  );
}
