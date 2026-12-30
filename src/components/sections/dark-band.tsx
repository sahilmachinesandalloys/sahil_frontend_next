import type { ReactNode } from "react";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/reveal";

interface DarkBandProps {
  title: string;
  text: string;
  /** Orange line on top and a lighter background. */
  accent?: boolean;
  children: ReactNode;
}

/** Dark strip with one message. Pass the buttons as children. */
export function DarkBand({ title, text, accent, children }: DarkBandProps) {
  return (
    <section
      className={cn("section-y text-white", accent ? "border-t-[3px] border-[#c54217] bg-[#1c2022]" : "bg-works")}
    >
      <div className="wrap flex flex-wrap items-center justify-between gap-4 md:gap-6">
        <Reveal from="left" className="max-w-[960px]">
          <AnimatedTitle text={title} className="text-title font-bold max-md:text-balance max-md:text-[29px]" />
          <p className="mt-3.5 max-w-[795px] leading-[1.61] text-[#e0e6e9] md:text-[clamp(1rem,1.02vw,1.125rem)]">
            {text}
          </p>
        </Reveal>
        <Reveal from="right" className="mt-3.5 flex flex-wrap gap-2.5">
          {children}
        </Reveal>
      </div>
    </section>
  );
}
