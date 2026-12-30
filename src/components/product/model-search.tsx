"use client";

import Link from "next/link";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/search-input";
import { useAccessories } from "@/hooks/use-accessories";
import { useCatalogue } from "@/hooks/use-catalogue";
import { cn } from "@/lib/cn";
import { accessoryHref } from "@/lib/routes";
import { searchAccessories, searchModels } from "@/lib/search";
import { ModelResults } from "./model-results";

/** Search box with a drop-down of matching models. The catalogue loads on first focus. */
export function ModelSearch({
  label,
  placeholder,
  clearable,
  withAccessories = false,
  className,
}: {
  label: string;
  placeholder: string;
  /** Adds the ✕ button. */
  clearable?: boolean;
  /** Also finds accessories, such as "ATC". */
  withAccessories?: boolean;
  className?: string;
}) {
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const catalogue = useCatalogue(active);
  const accessories = useAccessories(active && withAccessories);
  const resultsId = useId();
  const results = useMemo(() => (catalogue ? searchModels(catalogue, deferred) : []), [catalogue, deferred]);
  const parts = searchAccessories(accessories, deferred);
  const show = open && deferred.trim() !== "" && catalogue !== null;

  return (
    <div
      className={cn("relative", className)}
      onFocus={() => setActive(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <SearchInput
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        label={label}
        aria-controls={show ? resultsId : undefined}
        placeholder={placeholder}
        onClear={clearable ? () => setQuery("") : undefined}
        className="h-full"
      />
      {show && (
        <div
          id={resultsId}
          className="absolute inset-x-0 top-full z-30 mt-1 max-h-96 overflow-y-auto rounded-card border border-line bg-white shadow-menu"
        >
          <p role="status" className="sr-only">
            {results.length} matching models{withAccessories && `, ${parts.length} matching accessories`}
          </p>
          {results.length > 0 && <ModelResults results={results} onSelect={() => setOpen(false)} />}
          {parts.length > 0 && (
            <ul className="divide-y divide-line">
              {parts.map((part) => (
                <li key={part.name}>
                  <Link
                    href={accessoryHref(part.name)}
                    onClick={() => setOpen(false)}
                    className="group flex min-h-16 items-center gap-4 px-4 py-2.5 hover:bg-mist focus-visible:-outline-offset-2"
                  >
                    <span className="min-w-0 flex-1">
                      <strong className="block">{part.name}</strong>
                      <span className="block text-[0.8rem] text-body">{part.group}</span>
                    </span>
                    <Icon name="arrowRight" className="text-brand transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {results.length === 0 && parts.length === 0 && (
            <p className="p-4 text-sm text-body">No model matches “{deferred}”. Try a code such as GM 40.</p>
          )}
        </div>
      )}
    </div>
  );
}
