"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import { quickValue, type SpecList } from "@/lib/compare";
import type { ToolModel } from "@/types/catalogue";

const row =
  "grid grid-cols-[1.25fr_1fr_1fr] gap-1.5 border-b border-[#ccdae1] px-1.5 py-[7px] text-[13px] leading-[1.3] md:gap-2.5 md:text-sm md:leading-[1.3]";

function Photo({ model, className }: { model: ToolModel; className?: string }) {
  return (
    <Link href={model.href} className={cn("group px-4 py-2.5 max-md:hidden", className)}>
      <Image
        src={model.image}
        alt={model.code}
        width={368}
        height={284}
        className="h-[142px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
      />
    </Link>
  );
}

interface QuickCompareProps {
  models: ToolModel[];
  /** Pair the section starts with, when both are of one family. */
  start: [ToolModel, ToolModel];
  specsOf: (model: ToolModel) => SpecList;
  onOpen: (first: string, second: string) => void;
}

/** First three dimensions of two models of one family. */
export function QuickCompare({ models, start, specsOf, onOpen }: QuickCompareProps) {
  const [pair, setPair] = useState(() =>
    start[0].familyId === start[1].familyId
      ? start
      : (models.filter(({ familyId }) => familyId === models[0].familyId).slice(0, 2) as [ToolModel, ToolModel]),
  );
  const [first, second] = pair;
  const inFamily = (id: string) => models.filter(({ familyId }) => familyId === id);
  const family = inFamily(first.familyId);
  const families = [...new Map(models.map((model) => [model.familyId, model.family]))].filter(
    ([id]) => inFamily(id).length > 1,
  );

  /** Sets one side. If both would be the same, the other side moves on to the next model. */
  const choose = (side: 0 | 1, id: string) => {
    const model = family.find((item) => item.id === id)!;
    const other = pair[1 - side];
    const next = other.id === id ? family[(family.indexOf(other) + 1) % family.length] : other;
    setPair(side ? [next, model] : [model, next]);
  };

  return (
    <section className="border-b border-[#ccdae1] py-4 md:py-8">
      <div className="wrap">
        <SectionHeading
          size="compact"
          eyebrow="Side by side"
          title="Quick check within one family"
          eyebrowClassName="mb-1.5! pt-2 leading-[1.35]! max-md:text-[10px]"
        />
        <Reveal className="mt-[13px] grid items-center gap-2.5 md:mt-[15px] md:grid-cols-[1fr_1fr] md:gap-3 lg:grid-cols-[1.63fr_1fr_1fr_auto] [&_select]:min-h-11">
          <Select
            aria-label="Choose family"
            className="md:max-lg:col-span-2"
            value={first.familyId}
            onChange={(event) => setPair(inFamily(event.target.value).slice(0, 2) as [ToolModel, ToolModel])}
          >
            {families.map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </Select>
          {([0, 1] as const).map((side) => (
            <Select
              key={side}
              aria-label={side ? "Second machine" : "First machine"}
              value={pair[side].id}
              onChange={(event) => choose(side, event.target.value)}
            >
              {family.map(({ id, code }) => (
                <option key={id} value={id}>
                  {code}
                </option>
              ))}
            </Select>
          ))}
          <Button
            iconAfter="arrowRight"
            className="px-4! md:max-lg:col-span-2"
            onClick={() => onOpen(first.id, second.id)}
          >
            Open full comparison
          </Button>
        </Reveal>
        <div
          aria-live="polite"
          className="mt-[13px] grid items-center gap-4 md:mt-[15px] md:grid-cols-[15%_minmax(0,1fr)_15%]"
        >
          <Photo model={first} />
          <dl>
            <div className={row}>
              <dt className="text-[10px] font-bold uppercase leading-[1.35] tracking-[0.05em] text-brand-dark md:pt-px">
                Catalogue
              </dt>
              <dd className="font-bold">{first.code}</dd>
              <dd className="font-bold">{second.code}</dd>
            </div>
            {specsOf(first)
              .slice(0, 3)
              .map(([label]) => (
                <div key={label} className={row}>
                  <dt>{label}</dt>
                  <dd className="font-semibold">{quickValue(first, specsOf(first), label)}</dd>
                  <dd className="font-semibold">{quickValue(second, specsOf(second), label)}</dd>
                </div>
              ))}
          </dl>
          <Photo model={second} />
        </div>
      </div>
    </section>
  );
}
