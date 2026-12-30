import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Notice({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p
      className={cn(
        "rounded-lg border-l-4 border-brand bg-[#fff3e6] px-4 py-2.5 text-[0.93rem] text-[#6b3d0c]",
        className,
      )}
    >
      {children}
    </p>
  );
}
