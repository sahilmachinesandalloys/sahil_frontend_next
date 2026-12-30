"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { SearchInput } from "@/components/ui/search-input";
import { SectionHeading } from "@/components/ui/section-heading";
import { Select } from "@/components/ui/select";
import { TextLink, textLinkClass } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { matches } from "@/lib/search";
import type { Category, FamilyListing } from "@/types/catalogue";
import { ModelGroup } from "./model-group";
import type { View } from "./view-toggle";

/** Families up to this size open as cards, larger ones as a list. */
const SMALL_FAMILY = 4;
const viewLink = "min-h-[42px] text-[15px] font-bold text-[#b3390a] hover:underline";

interface RangeExplorerProps {
  /** Name of the division being listed. */
  name: string;
  categories: Pick<Category, "id" | "name">[];
  families: FamilyListing[];
}

/** Every model of a division, grouped by family, with search and cards or list view. */
export function RangeExplorer({ name, categories, families }: RangeExplorerProps) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View | null>(null);
  const search = useDeferredValue(query.trim());

  const visible = useMemo(
    () =>
      families
        .map((family) => ({
          ...family,
          models: search
            ? family.models.filter((model) => matches(`${model.code} ${model.title} ${family.name}`, search))
            : family.models,
        }))
        .filter((family) => family.models.length > 0),
    [families, search],
  );
  const count = visible.reduce((sum, family) => sum + family.models.length, 0);

  return (
    <section id="range" className="section-y bg-mist">
      <div className="wrap">
        <SectionHeading title="Complete model range" bar className="mb-4">
          <button type="button" onClick={() => setQuery("")} className={textLinkClass}>
            Show all models
          </button>
        </SectionHeading>

        <SearchInput
          label={`Search within ${name}`}
          placeholder={`Search within ${name}`}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onClear={() => setQuery("")}
          className="[&_input]:min-h-[59px]"
        />

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
          <Select
            aria-label="Jump to a family"
            value=""
            onChange={(event) => document.getElementById(event.target.value)?.scrollIntoView({ behavior: "smooth" })}
            className="w-full sm:w-[420px] [&_select]:min-h-11"
          >
            <option value="">Jump to a family…</option>
            {visible.map((family) => (
              <option key={family.id} value={family.id}>
                {family.name}
              </option>
            ))}
          </Select>
          <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")} className={viewLink}>
            List all
          </button>
          <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")} className={viewLink}>
            Show cards
          </button>
          <p role="status" className="sr-only">
            {count} {count === 1 ? "model" : "models"}
          </p>
        </div>

        {count === 0 && (
          <p className="mt-6 rounded-card border border-line bg-white p-6 text-body">
            No model in {name} matches “{search}”. Check the code or show all models.
          </p>
        )}

        {categories.map((category, i) => {
          const group = visible.filter((family) => family.categoryId === category.id);
          if (group.length === 0) return null;
          return (
            <div key={category.id} className={cn("mt-[21px]", i > 0 && "border-t border-[#d5e0e5]")}>
              {categories.length > 1 && (
                <h3 className="text-title font-bold leading-[1.12] tracking-[-0.042em] max-md:text-[24.6px]!">
                  {category.name}
                </h3>
              )}
              {group.map((family) => (
                <div key={family.id} id={family.id} className="mt-5 scroll-mt-28">
                  <div className="mb-2.5 flex items-center justify-between gap-4">
                    <div className="max-w-[681px]">
                      <h4 className="text-xl font-bold leading-[1.22] tracking-[-0.031em]">{family.name}</h4>
                      <p className="my-1.5 text-[15px] leading-[1.45] text-body">{family.intro}</p>
                    </div>
                    <TextLink href={family.href} className="shrink-0">
                      View family
                    </TextLink>
                  </div>
                  {/* The key applies "List all" and "Show cards" to every group. */}
                  <ModelGroup
                    key={view}
                    models={family.models}
                    startView={view ?? (family.models.length > SMALL_FAMILY ? "list" : "grid")}
                    family={family.name}
                  />
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
