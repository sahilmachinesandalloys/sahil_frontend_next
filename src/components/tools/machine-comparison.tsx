"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { useSpecs } from "@/hooks/use-specs";
import type { SpecList } from "@/lib/compare";
import type { ToolModel } from "@/types/catalogue";
import { FullCompare } from "./full-compare";
import { QuickCompare } from "./quick-compare";

interface MachineComparisonProps {
  models: ToolModel[];
  /** Specifications of the first pair, so the table is there before the rest has loaded. */
  startSpecs: Record<string, SpecList>;
}

/** Quick check and detailed table. The pair is kept in the address as `?a=` and `?b=`. */
export function MachineComparison({ models, startSpecs }: MachineComparisonProps) {
  const params = useSearchParams();
  const { ready, withSpecs } = useSpecs();
  const detail = useRef<HTMLElement>(null);

  /** The asked pair. A missing second machine is the next one of the same family. */
  const pairOf = (a: string | null, b: string | null): [ToolModel, ToolModel] => {
    const first = models.find(({ id }) => id === a) ?? models[0];
    const others = models.filter(({ id }) => id !== first.id);
    const second = models.find(({ id }) => id === b);
    return [first, second ?? others.find(({ familyId }) => familyId === first.familyId) ?? others[0]];
  };
  const [pair, setPair] = useState(() => pairOf(params.get("a"), params.get("b")));

  const specsOf = (model: ToolModel): SpecList =>
    ready ? withSpecs(model as never).specs.map(({ label, value }) => [label, value]) : (startSpecs[model.id] ?? []);

  const change = (a: string, b: string) => {
    setPair(pairOf(a, b));
    window.history.replaceState(window.history.state, "", `?a=${a}&b=${b}${window.location.hash}`);
  };

  return (
    <>
      <QuickCompare
        models={models}
        start={pair}
        specsOf={specsOf}
        onOpen={(a, b) => {
          change(a, b);
          detail.current?.scrollIntoView({ behavior: "smooth" });
        }}
      />
      <section ref={detail} className="section-y scroll-mt-20">
        <FullCompare models={models} pair={pair} specsOf={specsOf} onChange={change} />
      </section>
    </>
  );
}
