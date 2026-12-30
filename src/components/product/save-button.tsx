"use client";

import { Icon } from "@/components/ui/icon";
import { useShortlist } from "@/hooks/use-shortlist";
import { cn } from "@/lib/cn";

/** Adds a model to the shortlist or removes it. */
export function SaveButton({ id, code, className }: { id: string; code: string; className?: string }) {
  const { ids, toggle } = useShortlist();
  const saved = ids.includes(id);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${code} from shortlist` : `Save ${code} to shortlist`}
      onClick={() => toggle(id)}
      className={cn(
        "flex min-h-10 items-center gap-2 text-sm font-semibold hover:text-brand-dark",
        saved && "text-brand-dark",
        className,
      )}
    >
      <Icon name={saved ? "check" : "bookmark"} className="size-[1.15rem]" /> {saved ? "Saved" : "Save"}
    </button>
  );
}
