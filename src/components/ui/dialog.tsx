"use client";

import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

const sizes = {
  sm: "max-w-[38.44rem]",
  md: "max-w-[42.5rem]",
  sheet: "max-w-[51.25rem]",
  lg: "max-w-[58.5rem]",
  wide: "max-w-[62.19rem]",
  xl: "max-w-[70rem]",
} as const;

export interface DialogProps {
  title: string;
  /** Small line above the title. */
  eyebrow?: string;
  onClose: () => void;
  size?: keyof typeof sizes;
  /** "navy" is the dark bar for photos and documents. "plain" shows only the eyebrow, for sheets with their own title. */
  tone?: "white" | "navy" | "plain";
  onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void;
  children: ReactNode;
}

/**
 * Native modal dialog: focus trapping and Escape are handled by the browser.
 * Render it only while open. Add `data-autofocus` to the field that should get focus first.
 */
export function Dialog({ title, eyebrow, onClose, size = "sm", tone = "white", onKeyDown, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const navy = tone === "navy";
  const plain = tone === "plain";

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    dialog?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className={cn(
        "m-auto max-h-[92dvh] w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] overflow-y-auto rounded-card bg-white text-left text-base font-normal text-ink shadow-menu backdrop:bg-navy-deep/65 backdrop:backdrop-blur-sm motion-safe:animate-rise",
        plain && "border-t-4 border-[#de5026]",
        sizes[size],
      )}
    >
      <div
        className={cn(
          "sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3 md:px-7",
          navy && "bg-navy text-white",
          plain && "bg-white pb-0! pt-5! md:px-[30px]!",
          !navy && !plain && "border-b border-line bg-white md:py-4",
        )}
      >
        <div>
          {eyebrow && (
            <p className="mb-0.5 text-[0.69rem] font-bold uppercase tracking-[0.13em] text-brand-dark">{eyebrow}</p>
          )}
          <h2
            id={titleId}
            className={cn(
              "font-bold",
              plain && "sr-only",
              navy ? "text-[0.95rem]" : "text-xl tracking-[-0.035em] md:text-2xl",
            )}
          >
            {title}
          </h2>
        </div>
        <button
          type="button"
          aria-label={plain ? undefined : "Close"}
          onClick={() => ref.current?.close()}
          className={cn(
            "flex min-h-10 min-w-10 shrink-0 items-center justify-center gap-2 text-[15px] font-bold",
            navy ? "hover:text-brand-soft" : "hover:text-brand",
            plain && "min-h-11 text-brand-dark",
          )}
        >
          <Icon name="close" className={plain ? "size-[22px]" : "size-5"} />
          {plain && "Close"}
        </button>
      </div>
      {children}
    </dialog>
  );
}
