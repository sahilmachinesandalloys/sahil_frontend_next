import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

/** Link under the text, with a larger area to tap. */
export const blockLink = "min-h-[43px] text-[15px]!";

export const blockTitle =
  "text-[21.6px] font-bold leading-[1.18] tracking-[-0.037em] md:text-[clamp(21.6px,2.09vw,36.8px)]";

export const blockText =
  "mb-[22px] mt-3.5 max-w-[636px] text-pretty text-[1.05rem] leading-[1.69] text-[#4a5357] md:mt-6";

interface TextBlockProps {
  title: string;
  text: string;
  /** Links under the text. */
  children?: ReactNode;
  className?: string;
}

/** Title and text for one half of a two-column section. */
export function TextBlock({ title, text, children, className }: TextBlockProps) {
  return (
    <Reveal from="right" className={className}>
      <h3 className={blockTitle}>{title}</h3>
      <p className={blockText}>{text}</p>
      {children}
    </Reveal>
  );
}
