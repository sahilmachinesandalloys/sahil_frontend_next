import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  dark: "text-brand-dark",
  light: "text-brand-soft",
  blue: "text-azure",
  sky: "text-sky",
  ice: "text-[#a9cfff]",
  amber: "text-[#ffb737]",
  indigo: "text-[#3f48ae]",
  peach: "text-[#ff9b62]",
  aqua: "text-[#95e2ff]",
  rust: "text-[#9d3c00]",
  teal: "text-[#036582]",
  green: "text-[#006763]",
  aquaGreen: "text-[#8df4d2]",
} as const;

export type EyebrowTone = keyof typeof tones;

interface EyebrowProps {
  children: ReactNode;
  /** Shows the slanted brand line before the text. */
  line?: boolean;
  tone?: EyebrowTone;
  className?: string;
}

/** Small uppercase label that sits above a heading. */
export function Eyebrow({ children, line, tone = "dark", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-[0.69rem] font-bold uppercase leading-normal tracking-[0.13em]",
        tones[tone],
        className,
      )}
    >
      {line && (
        <span aria-hidden="true" className="h-[3px] w-7 -skew-x-[24deg] bg-linear-to-r from-[#ff8a00] to-[#ff3d00]" />
      )}
      {children}
    </p>
  );
}
