import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

/** Native select in the site style. Always give it an `aria-label`. */
export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <span className={cn("relative block min-w-0", className)}>
      <select
        {...props}
        className="min-h-12 w-full appearance-none truncate rounded-[3px] border border-[#b5c4cc] bg-white pl-2.5 pr-7 md:pl-3 md:pr-9 text-[0.95rem]"
      />
      <Icon
        name="chevronDown"
        className="pointer-events-none absolute right-2 top-1/2 md:right-3 size-4 -translate-y-1/2"
      />
    </span>
  );
}
