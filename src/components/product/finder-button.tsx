"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import type { FinderTab } from "./machine-finder";

// Loaded the first time it is opened.
const MachineFinder = dynamic(() => import("./machine-finder").then((m) => m.MachineFinder));

interface FinderButtonProps {
  tab?: FinderTab;
  familyId?: string;
  picked?: string[];
  className?: string;
  children: ReactNode;
}

/** Any button that opens the machine finder. */
export function FinderButton({ className, children, ...finder }: FinderButtonProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {open && <MachineFinder {...finder} onClose={() => setOpen(false)} />}
    </>
  );
}
