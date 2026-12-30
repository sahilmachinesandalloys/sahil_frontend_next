"use client";

import { cn } from "@/lib/cn";
import type { View } from "./view-toggle";

/** "Cards | List" switch above a group of models. */
export function SegmentedToggle({ view, onChange }: { view: View; onChange: (view: View) => void }) {
  return (
    <div
      role="group"
      aria-label="Product view"
      className="flex gap-0.5 rounded-md border border-[#ccd1d0] bg-white p-[3px]"
    >
      {(
        [
          ["grid", "Cards"],
          ["list", "List"],
        ] as const
      ).map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-pressed={view === value}
          onClick={() => onChange(value)}
          className={cn(
            "min-h-[38px] rounded-sm px-[18px] text-sm font-semibold transition-colors",
            view === value ? "bg-[#092e49] text-white" : "text-[#12304a] hover:bg-mist",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
