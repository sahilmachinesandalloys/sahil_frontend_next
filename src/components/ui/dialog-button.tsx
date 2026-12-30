"use client";

import { useState, type ReactNode } from "react";
import { Button, type ButtonVariant } from "./button";
import { Dialog, type DialogProps } from "./dialog";
import type { IconName } from "./icon";

export interface DialogButtonProps extends Pick<DialogProps, "title" | "eyebrow" | "size" | "tone"> {
  /** What the button shows. */
  label: ReactNode;
  /** Uses the site button; without it the button has only `className`. */
  variant?: ButtonVariant;
  icon?: IconName;
  className?: string;
  ariaLabel?: string;
  /** Contents of the dialog, created only while it is open. */
  children: ReactNode;
}

/** Button that opens a dialog. Used for photos, documents, comparisons and enquiries. */
export function DialogButton({ label, variant, icon, className, ariaLabel, children, ...dialog }: DialogButtonProps) {
  const [open, setOpen] = useState(false);
  const shared = {
    "aria-haspopup": "dialog",
    "aria-label": ariaLabel,
    onClick: () => setOpen(true),
    className,
  } as const;

  return (
    <>
      {variant ? (
        <Button variant={variant} icon={icon} {...shared}>
          {label}
        </Button>
      ) : (
        <button type="button" {...shared}>
          {label}
        </button>
      )}
      {open && (
        <Dialog {...dialog} onClose={() => setOpen(false)}>
          {children}
        </Dialog>
      )}
    </>
  );
}
