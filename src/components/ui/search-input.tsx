"use client";

import { useRef, type ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

interface SearchInputProps extends Omit<ComponentProps<"input">, "type" | "aria-label" | "ref"> {
  /** Read by screen readers. */
  label: string;
  /** Shows a ✕ button that empties the field. */
  onClear?: () => void;
}

/** The one search field of the site. `className` styles its wrapper. */
export function SearchInput({ label, onClear, className, ...props }: SearchInputProps) {
  const input = useRef<HTMLInputElement>(null);

  return (
    <div className={cn("relative", className)}>
      <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink" />
      <input
        ref={input}
        type="search"
        aria-label={label}
        autoComplete="off"
        {...props}
        className={cn(
          "h-full min-h-12 w-full rounded-[3px] border border-[#b5c4cc] text-ellipsis bg-white pl-12 text-base placeholder:text-body",
          onClear ? "pr-16 [&::-webkit-search-cancel-button]:hidden" : "pr-3",
        )}
      />
      {onClear && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            onClear();
            input.current?.focus();
          }}
          className="absolute right-5 top-1/2 grid size-10 -translate-y-1/2 place-items-center hover:text-brand"
        >
          <Icon name="close" />
        </button>
      )}
    </div>
  );
}
