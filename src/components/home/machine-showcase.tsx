"use client";

import { useState } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ModelCard } from "@/components/product/model-card";
import { ModelSearch } from "@/components/product/model-search";
import { ViewToggle, toggleClass, type View } from "@/components/product/view-toggle";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import type { ShowcaseTab } from "@/data/home";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

export function MachineShowcase({ tabs }: { tabs: ShowcaseTab[] }) {
  const [current, setCurrent] = useState(0);
  const [view, setView] = useState<View>("grid");
  const tab = tabs[current];

  return (
    <section id="divisions" className="section-y">
      <div className="wrap">
        <SectionHeading
          eyebrow="Machine portfolio"
          title="Explore by machine type"
          bar
          align="center"
          size="title"
          className="max-md:[&_h2]:text-[29px]"
        >
          <div className="flex flex-wrap items-center gap-3 max-md:mt-2.5 max-md:w-full md:mt-[26px]">
            <ModelSearch
              label="Find a model or family"
              placeholder="Find a model or family"
              className="w-full md:w-[355px] [&_input]:min-h-[46px] md:[&_input]:text-[15px]"
            />
            <TextLink href={tab.link.href}>{tab.link.label}</TextLink>
          </div>
        </SectionHeading>

        <div className="mt-4 flex items-center justify-between gap-3 md:mt-[23px]">
          <div role="group" aria-label="Product divisions" className="hidden flex-wrap gap-[7px] lg:flex">
            {tabs.map((item, i) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={i === current}
                onClick={() => setCurrent(i)}
                className={cn(
                  "min-h-11 rounded-xs border px-[clamp(1.1rem,1.26vw,22px)] text-sm font-bold",
                  toggleClass(i === current),
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <label className="flex min-w-0 flex-1 items-center gap-3 text-xs font-bold lg:hidden">
            Product division
            <select
              value={current}
              onChange={(event) => setCurrent(Number(event.target.value))}
              className="min-h-12 min-w-0 flex-1 rounded-[3px] border border-[#d6d8d6] bg-white px-2 text-base font-normal"
            >
              {tabs.map((item, i) => (
                <option key={item.label} value={i}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <ViewToggle view={view} onChange={setView} />
        </div>

        {/* The key restarts the card animation when the tab or view changes. */}
        <RevealGroup
          key={`${current}-${view}`}
          aria-live="polite"
          className={cn(
            "mt-4 grid md:mt-[23px]",
            view === "grid" ? "grid-cols-2 gap-2.5 md:gap-[22px] lg:grid-cols-4" : "gap-2",
            view === "grid" && tab.models.length === 3 && "lg:grid-cols-3",
          )}
        >
          {tab.models.map((model) => (
            <RevealItem key={model.id} from="tilt">
              <ModelCard model={model} view={view} />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
          <p className="text-sm text-body">Confirm the complete configuration with Sahil Engineering.</p>
          <TextLink href={routes.machines}>
            <Icon name="search" className="size-4" /> Find a model
          </TextLink>
        </div>
      </div>
    </section>
  );
}
