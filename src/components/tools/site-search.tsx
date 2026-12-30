"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { PageHero } from "@/components/sections/page-hero";
import { SizeResults } from "@/components/product/size-results";
import { Button } from "@/components/ui/button";
import { SideNote } from "@/components/sections/side-note";
import { useCatalogue } from "@/hooks/use-catalogue";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { sizeOptions } from "@/lib/size-search";
import { findCatalogueModels, findEntries, searchGroups, type SearchEntry, type SearchHit } from "@/lib/site-search";
import type { ToolModel } from "@/types/catalogue";
import { ModelStrip } from "./model-strip";
import { SearchBox } from "./search-box";

const MORE = 12;
const shortcuts = ["CNC VTL", "Gantry", "Boring"];

interface SiteSearchProps {
  models: ToolModel[];
  entries: SearchEntry[];
}

/** Reads the address. Kept apart so the page itself can be prerendered. */
function AddressValues({ onChange }: { onChange: (text: string | null, group: string | null) => void }) {
  const params = useSearchParams();
  const text = params.get("q");
  const group = params.get("in");
  useEffect(() => onChange(text, group), [onChange, text, group]);
  return null;
}

/** Search page: field, quick model strip and all results. The text and tab are kept in the address. */
export function SiteSearch({ models, entries }: SiteSearchProps) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(0);
  const [ready, setReady] = useState(false);
  const [limit, setLimit] = useState(MORE);
  const catalogue = useCatalogue();
  const list = useRef<HTMLUListElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const typed = useDeferredValue(query);

  // On opening, and when another search is started from the header while this page is shown.
  const [onAddress] = useState(() => (text: string | null, name: string | null) => {
    if (text !== null) setQuery((current) => (current.trim() === text ? current : text));
    if (name !== null)
      setGroup(
        Math.max(
          0,
          searchGroups.findIndex((item) => item === name),
        ),
      );
    setReady(true);
  });

  useEffect(() => {
    if (!ready) return;
    const next = new URLSearchParams();
    if (query.trim()) next.set("q", query.trim());
    if (group) next.set("in", searchGroups[group]);
    const text = next.toString();
    const address = `${window.location.pathname}${text && `?${text}`}${window.location.hash}`;
    window.history.replaceState(window.history.state, "", address);
  }, [ready, query, group]);

  const hits = useMemo<SearchHit[]>(() => {
    const name = searchGroups[group];
    const machines = group > 1 ? [] : catalogue ? findCatalogueModels(catalogue, typed) : null;
    const rest = findEntries(
      entries.filter((entry) => name === "All" || entry.group === name),
      typed,
    );
    // Until the catalogue has loaded, the plain list of models is enough.
    const start = models.map(({ code, family, division, href }) => ({
      title: code,
      text: `${family} · ${division}`,
      href,
    }));
    return [...(machines ?? (typed.trim() ? [] : start)), ...rest];
  }, [catalogue, entries, group, models, typed]);

  const sizes = sizeOptions(typed);

  const search = (text: string) => {
    setQuery(text);
    setLimit(MORE);
  };

  return (
    <>
      <Suspense>
        <AddressValues onChange={onAddress} />
      </Suspense>
      <PageHero
        eyebrow="Product and resource finder"
        title={["Search Sahil Machines"]}
        text="Find a model by code or search by machine type, industry or support need."
        tone="deep"
        photo="half"
        actions={
          <div className="-mt-3.5 w-full min-w-0">
            <SearchBox
              value={query}
              onChange={search}
              onSubmit={() => results.current?.scrollIntoView({ behavior: "smooth" })}
            />
            <div className="mt-3 flex flex-wrap gap-1.5 md:mt-6">
              {shortcuts.map((text) => (
                <button
                  key={text}
                  type="button"
                  onClick={() => search(text)}
                  className="min-h-[39px] rounded-sm border border-[#c6d5dd] bg-white px-3.5 text-[13px] font-bold tracking-[-0.014em] text-ink transition hover:border-brand hover:text-brand-dark"
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        }
      >
        <div className="relative overflow-hidden rounded-card bg-white max-md:hidden md:h-[clamp(220px,18.5vw,326px)]">
          <Image src="/images/products/turning.jpg" alt="" fill preload sizes="43vw" className="object-cover" />
        </div>
      </PageHero>

      <ModelStrip title="Search the model register" models={models} query={query} onClear={() => search("")} />

      <section className="section-y">
        <div ref={results} className="wrap scroll-mt-32">
          <div role="group" aria-label="Show results from" className="mb-[26px] flex flex-wrap gap-[7px]">
            {searchGroups.map((name, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={group === i}
                onClick={() => {
                  setGroup(i);
                  setLimit(MORE);
                }}
                className={cn(
                  "min-h-[42px] rounded-sm border px-2.5 text-sm font-bold leading-[1.4] transition-colors md:min-h-11 md:px-4",
                  group === i
                    ? "border-ink bg-ink text-white shadow-[inset_0_-3px_0_var(--color-brand)]"
                    : "border-[#c6d2d9] bg-white hover:border-ink",
                )}
              >
                {name}
              </button>
            ))}
          </div>
          <p
            role="status"
            className="mb-3 text-[11.5px] font-bold uppercase leading-normal tracking-[0.128em] text-brand-dark"
          >
            {hits.length + sizes.length} {hits.length + sizes.length === 1 ? "result" : "results"}
          </p>
          {sizes.length > 0 && <SizeResults options={sizes} />}
          {hits.length > 0 ? (
            <ul ref={list} className="border-t border-[#cedde2]">
              {hits.slice(0, limit).map(({ title, text, href }) => (
                <li key={`${title} ${href}`}>
                  <Link
                    href={href}
                    className="block border-b border-[#cedde2] py-[11px] font-bold leading-[1.4] tracking-[-0.016em] transition-colors hover:text-brand-dark md:text-xl md:leading-[1.4]"
                  >
                    {title}
                    <small className="mt-1.5 block text-sm font-normal leading-normal tracking-normal text-[#535a5e]">
                      {text}
                    </small>
                  </Link>
                </li>
              ))}
            </ul>
          ) : sizes.length > 0 ? null : (
            <>
              <SideNote className="">Try a shorter model code or another machine type.</SideNote>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                <Button href={routes.machines} variant="outline">
                  All machines
                </Button>
                <Button href={routes.engineeringEnquiry}>Ask our engineers</Button>
              </div>
            </>
          )}
          {hits.length > limit && (
            <Button
              variant="outline"
              className="mt-3.5"
              onClick={() => {
                setLimit(limit + MORE);
                // Moves the keyboard to the first new result.
                requestAnimationFrame(() => list.current?.querySelectorAll("a")[limit]?.focus({ preventScroll: true }));
              }}
            >
              Show more results
            </Button>
          )}
        </div>
      </section>
    </>
  );
}
