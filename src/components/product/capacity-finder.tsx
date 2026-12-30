"use client";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { withCommas } from "@/lib/names";
import { useCapacity } from "./capacity";

const icons = ["diameter", "height", "weight"] as const;

interface CapacityFinderProps {
  /** Line under the title. */
  lead?: string;
  note?: string;
  /** Background and button colours of the division. */
  background: string;
  bar: string;
}

/** Slim form: enter the size you need and see how many models can do it. */
export function CapacityFinder({
  lead = "Minimum requirements",
  note = "Enter one or more minimum capacities. Check tooling, fixtures and options with Engineering.",
  background,
  bar,
}: CapacityFinderProps) {
  const { fields, minimums, setMinimum, matching } = useCapacity();
  const showResults = () => document.getElementById("range")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      aria-label="Find a model"
      id="finder"
      className={cn("border-b border-line pb-[13px] pt-9 md:pt-[39px]", background)}
    >
      <Reveal className="wrap">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            showResults();
          }}
          className="grid grid-cols-3 items-center gap-1.5 md:gap-[13px] lg:grid-cols-[repeat(4,1fr)_250px]"
        >
          <div className="col-span-3 max-lg:mb-1 max-lg:flex max-lg:items-center max-lg:justify-between lg:col-span-1">
            <h2 className="text-[clamp(21px,1.84vw,2.03rem)] font-bold leading-[1.12] tracking-[-0.045em]">
              Find a model
            </h2>
            <p className="text-[11px] leading-[1.45] text-[#53636c] lg:mt-1 lg:text-[13px]">{lead}</p>
          </div>
          {fields.map((field, i) => (
            <label
              key={field.spec}
              className="relative flex min-h-[54px] items-center gap-2.5 rounded-[3px] border border-[#ccd5da] bg-white px-[7px] md:min-h-[63px] md:px-[15px] focus-within:border-azure"
            >
              <Icon name={icons[i]} className="size-6 text-brand max-md:hidden" />
              <span className="min-w-0 flex-1 text-[10px] font-bold leading-[1.55] text-[#3e4c54] md:text-xs">
                {field.label}
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={minimums[field.spec] ?? ""}
                  onChange={(event) => setMinimum(field.spec, event.target.value)}
                  placeholder={`e.g. ${withCommas(field.example ?? "")}`}
                  className="block w-full text-base leading-[1.48] max-md:pr-5 font-normal text-ink outline-none placeholder:text-[11px] placeholder:text-body md:placeholder:text-sm"
                />
              </span>
              <span className="self-end pb-2 text-[11px] text-body max-md:absolute max-md:bottom-0 max-md:right-[7px] md:text-[13px]">
                {field.unit}
              </span>
            </label>
          ))}
          <Button
            type="submit"
            variant="navy"
            iconAfter="arrowRight"
            className={cn(
              bar,
              "border-0! hover:brightness-125 col-span-3 min-h-[43px]! justify-between! text-[13px]! md:min-h-[63px]! md:text-sm! lg:col-span-1",
            )}
          >
            {matching.length === 0
              ? "Review filters"
              : `View ${matching.length} ${matching.length === 1 ? "result" : "results"}`}
          </Button>
        </form>
        <p className="mt-[25px] text-[11px] leading-[1.55] text-body md:mt-[26px] md:text-xs md:leading-[1.55]">
          {note}
        </p>
      </Reveal>
    </section>
  );
}
