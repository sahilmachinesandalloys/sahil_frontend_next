import { AnimatedTitle } from "@/components/motion/animated-title";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./eyebrow";

const sizes = {
  /** For the big photo gallery. */
  large: "text-[clamp(1.65rem,2.7vw,3rem)] leading-[1.085] tracking-[-0.049em]",
  title: "text-balance text-title",
  heading: "text-balance text-heading",
  /** For slim sections such as link rows. */
  compact: "text-balance text-[clamp(21px,1.89vw,2.2rem)] leading-[1.1] tracking-[-0.041em]",
} as const;

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  /** Short text under the title. */
  lead?: string;
  /** Shows the short brand bar above the title. */
  bar?: boolean;
  size?: keyof typeof sizes;
  /** How the controls line up with the heading. */
  align?: "start" | "center" | "end";
  /** Extra classes for the small line above the title. */
  eyebrowClassName?: string;
  /** Links or controls shown on the right. */
  children?: ReactNode;
  className?: string;
}

export function SectionHeading({
  title,
  eyebrow,
  lead,
  bar,
  size = "heading",
  align = "end",
  eyebrowClassName,
  children,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      from="none"
      className={cn(
        "flex flex-wrap justify-between gap-x-3 gap-y-2",
        { start: "items-start", center: "items-center", end: "items-end" }[align],
        className,
      )}
    >
      <div>
        {eyebrow && (
          <RevealItem from="left">
            <Eyebrow line className={cn(size === "compact" ? "mb-2.5" : "mb-3 tracking-[0.18em]", eyebrowClassName)}>
              {eyebrow}
            </Eyebrow>
          </RevealItem>
        )}
        {bar && <RevealItem from="draw" className="mb-3.5 h-[3px] w-9 bg-brand" />}
        <AnimatedTitle text={title} className={cn("font-bold", sizes[size])} />
        {lead && (
          <RevealItem from="left">
            <p className="mt-3 max-w-[795px] text-pretty leading-[1.61] text-[#555958] md:mt-3.5 md:text-[clamp(1rem,1.02vw,1.125rem)]">
              {lead}
            </p>
          </RevealItem>
        )}
      </div>
      {children && (
        <RevealItem from="right" className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {children}
        </RevealItem>
      )}
    </Reveal>
  );
}
