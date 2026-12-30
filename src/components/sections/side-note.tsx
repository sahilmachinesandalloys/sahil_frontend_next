import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Grey remark with an orange edge, under a form or a list. */
export const SideNote = ({ className = "mt-5", ...props }: ComponentProps<"p">) => (
  <p
    {...props}
    className={cn(
      "rounded-card border-l-[3px] border-[#de5026] bg-[#f1f4f6] px-[22px] py-4 text-sm leading-[1.61] text-[#3a5061]",
      className,
    )}
  />
);
