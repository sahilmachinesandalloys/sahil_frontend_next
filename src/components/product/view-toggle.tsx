"use client";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

export type View = "grid" | "list";

const views = [
  ["grid", "Grid view"],
  ["list", "List view"],
] as const;

export const toggleClass = (active: boolean) =>
  active
    ? "border-charcoal bg-charcoal text-white shadow-[inset_0_-3px_var(--color-brand)]"
    : "border-[#d6d8d6] bg-white text-charcoal hover:border-charcoal";

export function ViewToggle({
  view,
  onChange,
  listFirst,
}: {
  view: View;
  onChange: (view: View) => void;
  listFirst?: boolean;
}) {
  return (
    <div role="group" aria-label="Product view" className={cn("flex", listFirst && "flex-row-reverse justify-end")}>
      {views.map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          title={label}
          aria-pressed={view === value}
          onClick={() => onChange(value)}
          className={cn("grid size-11 place-items-center border", toggleClass(view === value))}
        >
          <Icon name={value} className="size-[1.1rem]" />
        </button>
      ))}
    </div>
  );
}
