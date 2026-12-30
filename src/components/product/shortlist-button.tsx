"use client";

import { Icon } from "@/components/ui/icon";
import { useShortlist } from "@/hooks/use-shortlist";
import { cn } from "@/lib/cn";
import { FinderButton } from "./finder-button";

/** Shows how many machines are saved and opens the shortlist. */
export function ShortlistButton({ framed, className }: { framed?: boolean; className?: string }) {
  const { ids } = useShortlist();

  return (
    <FinderButton
      tab="saved"
      className={cn(
        "flex min-h-10 items-center gap-2 text-sm font-semibold hover:text-brand-dark",
        framed &&
          "min-h-10 rounded-sm border border-line bg-white px-2.5 max-md:text-[13px] md:min-h-[50px] md:px-3.5 font-bold hover:border-ink",
        className,
      )}
    >
      <Icon name="bookmark" className="size-[1.15rem]" />
      Shortlist
      <span className="grid size-[23px] place-items-center rounded-full bg-brand-tint text-[0.8rem] text-brand-dark">
        {ids.length}
      </span>
    </FinderButton>
  );
}
