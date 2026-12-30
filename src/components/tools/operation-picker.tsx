"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useOperationSearch, type OperationChoice } from "@/hooks/use-operation-search";
import { routes } from "@/lib/routes";
import { OperationFields } from "./operation-fields";

/** Slim bar that starts "Find by workpiece" with a part and an operation. */
export function OperationPicker() {
  const search = useOperationSearch();
  const [chosen, setChosen] = useState<OperationChoice | null>(null);
  const choice = search.found.find(({ label }) => label === chosen?.label) ?? search.found[0];

  return (
    <section className="border-b border-[#ccdae1] bg-[#f1f6f9] py-1">
      <div className="wrap grid items-center gap-x-[42px] gap-y-[13px] md:grid-cols-[1fr_2.78fr]">
        <div>
          <Eyebrow line className="mb-1! text-[10px] leading-[1.35]! md:text-[11px]">
            Application engineering
          </Eyebrow>
          <p role="status" className="text-[19px] font-bold leading-[1.23] tracking-[-0.025em]">
            {search.count}
          </p>
        </div>
        <OperationFields search={search} choice={choice} onChoose={setChosen} className="md:grid-cols-2">
          {choice && (
            <Button
              href={`${routes.findByWorkpiece}?choice=${choice.part}-${choice.operation}`}
              iconAfter="arrowRight"
              className="min-h-11 px-4!"
            >
              Check this part
            </Button>
          )}
        </OperationFields>
      </div>
    </section>
  );
}
