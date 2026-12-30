"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";

// Loaded the first time it is opened, so it does not slow the first page view.
const AssistantDialog = dynamic(() => import("./assistant-dialog").then((m) => m.AssistantDialog));

interface AssistantButtonProps {
  className?: string;
  ariaLabel?: string;
  /** Runs before the dialog opens, for example to close a menu. */
  onOpen?: () => void;
  children: ReactNode;
}

/** Opens the product assistant from the header and the footer. */
export function AssistantButton({ className, ariaLabel, onOpen, children }: AssistantButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        onClick={() => {
          onOpen?.();
          setOpen(true);
        }}
        className={className}
      >
        {children}
      </button>
      {open && <AssistantDialog onClose={() => setOpen(false)} />}
    </>
  );
}
