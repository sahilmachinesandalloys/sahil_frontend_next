import type { ReactNode } from "react";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";

const looks = {
  white: "border-t border-[#d9e3e8] bg-white",
  mist: "border-t border-[#d9e3e8] bg-[#eef4f6]",
  dark: "bg-[#0a283b] text-white",
} as const;

interface DetailSectionProps {
  id: string;
  look?: keyof typeof looks;
  /** Leave out the title when the section places it itself. */
  eyebrow?: string;
  title?: string;
  children: ReactNode;
}

/** Heading of the detailed product sections. */
export function DetailHeading({ eyebrow, title, light }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <>
      <Eyebrow tone={light ? "light" : "dark"} className="leading-[1.35]!">
        {eyebrow}
      </Eyebrow>
      <AnimatedTitle
        text={title}
        className="mt-[7px] text-balance text-[clamp(26px,2.32vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.04em]"
      />
    </>
  );
}

/** One section of a detailed product page. */
export function DetailSection({ id, look = "white", eyebrow, title, children }: DetailSectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-[25px] text-[#0b2b3e] md:py-[2.75vw]", looks[look])}>
      <div className="wrap">
        {eyebrow && title && (
          <div className="mb-5">
            <DetailHeading eyebrow={eyebrow} title={title} />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/** Orange text button of these sections. */
export const detailLink =
  "inline-flex min-h-10 items-center gap-1.5 text-[15px] font-bold leading-[1.34] text-[#b53609] underline-offset-4 hover:underline";
/** Text of these sections. */
export const detailText = "text-pretty leading-[1.52] text-[#3a5264]";
