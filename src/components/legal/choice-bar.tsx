import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

/** Look of the small buttons in the bar. */
export const choiceClass = (on = false) =>
  cn(
    "inline-flex min-h-11 items-center rounded-sm border px-[11px] text-[13px] font-semibold leading-tight tracking-[-0.012em] transition-colors md:min-h-10 md:px-4 md:text-sm",
    on ? "border-[#07253c] bg-[#07523c] text-white" : "border-[#c6d2d9] bg-white text-[#0e3551] hover:border-ink",
  );

interface ChoiceBarProps {
  eyebrow: string;
  title: string;
  children: ReactNode;
}

/** Slim section with a heading on the left and small buttons on the right. */
export function ChoiceBar({ eyebrow, title, children }: ChoiceBarProps) {
  return (
    <section className="border-b border-[#ccdae1] py-4 md:py-[1.8vw]">
      <div className="wrap items-center gap-[42px] lg:flex">
        <SectionHeading
          size="compact"
          eyebrow={eyebrow}
          title={title}
          className="mb-[13px] shrink-0 lg:mb-0 lg:min-w-[289px]"
          eyebrowClassName="mb-1.5! pt-2 leading-[1.35]! max-md:text-[10px]"
        />
        <div className="flex flex-1 flex-wrap gap-1.5 lg:justify-end">{children}</div>
      </div>
    </section>
  );
}
