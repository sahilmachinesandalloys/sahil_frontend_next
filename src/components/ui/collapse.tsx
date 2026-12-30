import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Opens and closes its content smoothly, at its natural height. */
export function Collapse({ open, children, ...props }: { open: boolean } & Omit<ComponentProps<"div">, "className">) {
  return (
    <div
      {...props}
      data-accordion-panel=""
      className={cn(
        "grid transition-[grid-template-rows,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-0",
        open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
      )}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}
