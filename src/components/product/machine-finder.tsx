"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/search-input";
import { Select } from "@/components/ui/select";
import { useCatalogue } from "@/hooks/use-catalogue";
import { useRecent } from "@/hooks/use-recent";
import { useShortlist } from "@/hooks/use-shortlist";
import { useSpecs } from "@/hooks/use-specs";
import { cn } from "@/lib/cn";
import { matches } from "@/lib/search";
import { CompareTable } from "./compare-table";
import { SaveButton } from "./save-button";

export type FinderTab = "all" | "saved" | "recent";

const titles: Record<FinderTab, string> = {
  all: "Find a machine",
  saved: "Your shortlist",
  recent: "Recently viewed",
};

interface MachineFinderProps {
  onClose: () => void;
  tab?: FinderTab;
  /** Family listed first and model already chosen, when opened from a product page. */
  familyId?: string;
  picked?: string[];
}

/** The whole catalogue in one dialog: search, shortlist, recent machines and a two-model comparison. */
export function MachineFinder({ onClose, tab: firstTab = "all", familyId = "", picked = [] }: MachineFinderProps) {
  const catalogue = useCatalogue();
  const { ids: saved } = useShortlist();
  const recent = useRecent();
  const [tab, setTab] = useState(firstTab);
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState(familyId);
  const [chosen, setChosen] = useState(picked);
  const [comparing, setComparing] = useState(false);
  const { ready, withSpecs } = useSpecs(comparing);
  const search = useDeferredValue(query.trim());

  const names = new Map(catalogue?.families.map((item) => [item.id, item.name]));
  const models = catalogue?.models ?? [];
  const pool =
    tab === "all" ? models : (tab === "saved" ? saved : recent).flatMap((id) => models.find((m) => m.id === id) ?? []);
  const results = pool.filter(
    (model) =>
      (!family || model.familyId === family || model.divisionId === family) &&
      (!search || matches(`${model.code} ${model.title} ${names.get(model.familyId)}`, search)),
  );
  const chosenModels = chosen.flatMap((id) => models.find((model) => model.id === id) ?? []);

  const open = (next: FinderTab) => {
    setTab(next);
    setQuery("");
    setFamily("");
  };
  const choose = (id: string) =>
    setChosen((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list.slice(-1), id]));

  return (
    <Dialog
      title={comparing ? "Compare two machines" : titles[tab]}
      eyebrow="SURAJ / Machine catalogue"
      size="lg"
      onClose={onClose}
    >
      {comparing ? (
        <div className="p-5 md:p-7">
          {ready ? <CompareTable models={chosenModels.map(withSpecs)} /> : <p className="text-body">Loading…</p>}
          <Button variant="outline" className="mt-5" onClick={() => setComparing(false)}>
            Back to the list
          </Button>
        </div>
      ) : (
        <>
          <div className="border-b border-line px-5 pb-4 md:px-7">
            <div className="mb-4 flex gap-6 overflow-x-auto border-b border-line">
              {(
                [
                  ["all", "All machines"],
                  ["saved", `Shortlist (${saved.length})`],
                  ["recent", "Recently viewed"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={tab === id}
                  onClick={() => open(id)}
                  className={cn(
                    "-mb-px min-h-11 shrink-0 border-b-[3px] text-sm font-bold focus-visible:-outline-offset-2",
                    tab === id ? "border-brand text-brand-dark" : "border-transparent hover:text-brand-dark",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="grid gap-2.5 sm:grid-cols-[1.25fr_1fr]">
              <SearchInput
                data-autofocus
                label="Search by model or family"
                placeholder="Search by model or family"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <Select
                aria-label="Division or family"
                value={family}
                onChange={(event) => setFamily(event.target.value)}
              >
                <option value="">All divisions</option>
                {catalogue?.divisions.map((division) => (
                  <optgroup key={division.id} label={division.name}>
                    <option value={division.id}>All {division.name.toLowerCase()}</option>
                    {catalogue.families
                      .filter((item) => item.divisionId === division.id)
                      .map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </Select>
            </div>
            <p role="status" className="mt-2.5 text-sm font-semibold text-body">
              {catalogue ? `${results.length} ${results.length === 1 ? "model" : "models"} found` : "Loading machines…"}
            </p>
          </div>

          {catalogue && results.length === 0 ? (
            <div className="px-5 py-12 text-center">
              <h3 className="text-xl font-bold">
                {search || family
                  ? "No model matches"
                  : tab === "saved"
                    ? "No saved models yet"
                    : "No recent models yet"}
              </h3>
              <p className="mx-auto mb-5 mt-2 max-w-sm text-body">
                Open a machine or use Save beside a model to return here later.
              </p>
              <Button variant="black" onClick={() => open("all")}>
                Browse all machines
              </Button>
            </div>
          ) : (
            <ul className="max-h-[47dvh] divide-y divide-line overflow-y-auto">
              {results.map((model) => {
                const on = chosen.includes(model.id);
                return (
                  <li key={model.id} className="flex flex-wrap items-center gap-x-[15px] gap-y-1 px-5 py-2.5 md:px-7">
                    <Link
                      href={model.href}
                      onClick={onClose}
                      className="group flex min-w-0 flex-1 basis-64 items-center gap-4 py-[11px] hover:text-brand-dark"
                    >
                      <Image
                        src={model.image}
                        alt=""
                        width={78}
                        height={62}
                        className="h-[62px] w-[78px] object-contain"
                      />
                      <span className="min-w-0 flex-1">
                        <strong className="block text-[17px] leading-tight tracking-[-0.026em]">{model.code}</strong>
                        <span className="mt-1 block text-[13px] leading-tight text-body">
                          {names.get(model.familyId)}
                        </span>
                      </span>
                      <Icon name="arrowRight" className="text-brand transition-transform group-hover:translate-x-1" />
                    </Link>
                    <SaveButton
                      id={model.id}
                      code={model.code}
                      className="justify-center rounded-sm border border-line bg-white px-3 hover:border-ink max-sm:flex-1"
                    />
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-label={`${on ? "Remove from" : "Add to"} comparison: ${model.code}`}
                      onClick={() => choose(model.id)}
                      className={cn(
                        "flex min-h-11 items-center justify-center gap-2 rounded-sm border px-3 text-sm font-bold max-sm:flex-1",
                        on ? "border-charcoal bg-charcoal text-white" : "border-line hover:border-ink",
                      )}
                    >
                      <Icon name="compare" className="size-4" /> {on ? "Selected" : "Compare"}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t border-line bg-[#f4f5f2] px-5 py-3 md:px-7">
            <p className="mr-auto text-sm text-body">
              {["Select two models to compare.", "Select a second model.", "Ready to compare."][chosenModels.length]}
            </p>
            {chosenModels.map((model) => (
              <button
                key={model.id}
                type="button"
                aria-label={`Remove ${model.code}`}
                onClick={() => choose(model.id)}
                className="flex min-h-9 items-center gap-2 rounded-sm border border-line bg-white px-3 text-sm font-bold"
              >
                {model.code} <Icon name="close" className="size-3" />
              </button>
            ))}
            <Button
              variant="black"
              icon="compare"
              disabled={chosenModels.length < 2}
              className="disabled:opacity-50"
              onClick={() => setComparing(true)}
            >
              Compare two
            </Button>
          </div>
        </>
      )}
    </Dialog>
  );
}
