"use client";

import { useDeferredValue, useState } from "react";
import { SearchInput } from "@/components/ui/search-input";
import { SectionHeading } from "@/components/ui/section-heading";
import { matches } from "@/lib/search";
import type { FamilyListing } from "@/types/catalogue";
import { ModelTiles } from "./model-group";
import { SegmentedToggle } from "./segmented-toggle";
import type { View } from "./view-toggle";

/** "Individual models" of a family, with a filter and cards or list view. */
export function FamilyModels({ family }: { family: FamilyListing }) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View>(family.models.length > 4 ? "list" : "grid");
  const search = useDeferredValue(query.trim());
  const models = family.models.filter((model) => !search || matches(`${model.code} ${model.title}`, search));

  return (
    <section id="models" className="section-y bg-mist">
      <div className="wrap">
        <SectionHeading title="Individual models" bar className="mb-4" />
        {family.models.length > 1 && (
          <div className="mb-2.5 grid grid-cols-[1.27fr_1fr] items-center gap-3.5 md:flex md:gap-3">
            <SearchInput
              label="Filter models in this family"
              placeholder="Filter models in this family"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="[&_input]:min-h-[46px] md:w-[27.8rem]"
            />
            <button
              type="button"
              disabled={!query}
              onClick={() => setQuery("")}
              className="min-h-11 rounded-sm bg-white px-2 text-sm font-bold max-md:text-left max-md:px-3 hover:text-brand-dark disabled:text-[#727a7e]"
            >
              Clear
            </button>
            <p role="status" className="text-sm font-semibold text-body">
              {models.length} of {family.models.length} models
            </p>
            <div className="ml-auto w-fit">
              <SegmentedToggle view={view} onChange={setView} />
            </div>
          </div>
        )}
        {models.length > 0 ? (
          <ModelTiles models={models} view={view} family={family.name} compact={family.models.length > 4} />
        ) : (
          <p className="rounded-card border border-line bg-white p-6 text-body">No model matches “{search}”.</p>
        )}
      </div>
    </section>
  );
}
