"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { DialogButton } from "@/components/ui/dialog-button";
import { cn } from "@/lib/cn";

interface PhotoButtonProps {
  src: string;
  title: string;
  /** Line under the large photo. */
  note?: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

function LargePhoto({ src, title, note }: Pick<PhotoButtonProps, "src" | "title" | "note">) {
  const [magnified, setMagnified] = useState(false);
  return (
    <>
      <div className="h-[min(62dvh,38rem)] overflow-auto bg-mist">
        <button
          type="button"
          aria-label={magnified ? "Show the whole photo" : "Magnify the photo"}
          onClick={() => setMagnified(!magnified)}
          className={cn("relative block h-full w-full", magnified ? "cursor-zoom-out" : "cursor-zoom-in")}
          style={magnified ? { height: "200%", width: "200%" } : undefined}
        >
          <Image src={src} alt={title} fill sizes={magnified ? "200vw" : "70rem"} className="object-contain" />
        </button>
      </div>
      <div className="flex min-h-14 items-center justify-between gap-4 bg-navy px-5 text-sm text-white md:px-7">
        {note}
        <button type="button" onClick={() => setMagnified(!magnified)} className="font-bold hover:text-brand-soft">
          {magnified ? "Fit" : "Magnify"}
        </button>
      </div>
    </>
  );
}

/** Opens a photo in a large viewer that can magnify it. */
export function PhotoButton({ src, title, note, className, ariaLabel, children }: PhotoButtonProps) {
  return (
    <DialogButton title={title} tone="navy" size="xl" label={children} className={className} ariaLabel={ariaLabel}>
      <LargePhoto src={src} title={title} note={note} />
    </DialogButton>
  );
}
