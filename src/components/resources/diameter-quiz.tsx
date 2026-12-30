"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

const answers = [
  {
    label: "150 mm",
    reply: "Correct. The diameter difference is 300 mm. Half lies on each side. Clamping still needs review.",
  },
  {
    label: "300 mm",
    reply: "That is the full difference between the two diameters. Divide it by two for the overhang on each side.",
  },
];

/** One small question about a blank that is wider than the table. */
export function DiameterQuiz() {
  const [chosen, setChosen] = useState<number>();

  return (
    <section className="border-b border-[#ccdae1] py-4 md:py-[1.8vw]">
      <div className="wrap items-center gap-[42px] lg:flex">
        <SectionHeading
          size="compact"
          eyebrow="CNC Academy"
          title="Which diameter matters?"
          className="mb-[13px] shrink-0 md:mb-4 lg:mb-0 lg:w-[min(21vw,370px)]"
          eyebrowClassName="mb-1.5! pt-2 leading-[1.35]! max-md:text-[10px]"
        />
        <div className="flex-1 rounded-card bg-[#edf3f7] px-5 py-[18px]">
          <strong className="block text-[15px] leading-[1.44] tracking-[-0.012em]">
            The blank is 1,300 mm across on a 1,000 mm table. What projects beyond each side when centred?
          </strong>
          <div className="mt-3 flex gap-1.5">
            {answers.map(({ label }, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={chosen === i}
                onClick={() => setChosen(i)}
                className={cn(
                  "min-h-11 rounded-sm border px-[11px] text-[13px] font-bold transition-colors md:min-h-10 md:px-4 md:text-sm",
                  chosen === i
                    ? "border-[#07253c] bg-[#07253c] text-white"
                    : "border-[#c6d2d9] bg-white text-[#0e3551] hover:border-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <p role="status" className="mt-[5px] text-[15px] leading-[1.42] text-[#435968]">
            {chosen === undefined ? "Choose an answer to check the geometry." : answers[chosen].reply}
          </p>
        </div>
      </div>
    </section>
  );
}
