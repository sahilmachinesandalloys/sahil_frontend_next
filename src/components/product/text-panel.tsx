import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const panelTitle = "text-panel font-bold";
export const panelText =
  "mb-[19px] mt-3.5 max-w-[48.26rem] text-pretty leading-[1.62] text-body md:mb-5 md:mt-[15px] md:text-[1.0625rem]";

/** Title, a paragraph and whatever follows. Used inside product tabs. */
export function TextPanel({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div>
      <h3 className={panelTitle}>{title}</h3>
      <p className={panelText}>{text}</p>
      {children}
    </div>
  );
}

/** Row of buttons and links that wraps on small screens. */
export function ActionRow({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("flex flex-wrap items-center gap-2.5", className)}>{children}</div>;
}
