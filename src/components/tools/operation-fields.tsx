"use client";

import type { ReactNode } from "react";
import { SearchInput } from "@/components/ui/search-input";
import { Select } from "@/components/ui/select";
import { textLinkClass } from "@/components/ui/text-link";
import type { OperationChoice, useOperationSearch } from "@/hooks/use-operation-search";
import { cn } from "@/lib/cn";

interface OperationFieldsProps {
  search: ReturnType<typeof useOperationSearch>;
  choice?: OperationChoice;
  onChoose: (choice: OperationChoice) => void;
  /** Button beside the list. */
  children: ReactNode;
  className?: string;
}

/** Search field and list of all operations. */
export function OperationFields({ search, choice, onChoose, children, className }: OperationFieldsProps) {
  const { text, setText, found } = search;

  return (
    <div className={cn("grid gap-2.5", className)}>
      <SearchInput
        label="Find by component or operation"
        placeholder="Search rings, drilling, shafts…"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="[&_input]:min-h-11"
      />
      {choice ? (
        <div className="flex flex-wrap gap-2.5">
          <Select
            aria-label="Component and process"
            value={choice.label}
            onChange={(event) => onChoose(found.find(({ label }) => label === event.target.value)!)}
            className="flex-1 max-md:basis-full [&_select]:min-h-11"
          >
            {found.map(({ label }) => (
              <option key={label}>{label}</option>
            ))}
          </Select>
          {children}
        </div>
      ) : (
        <button type="button" onClick={() => setText("")} className={cn(textLinkClass, "w-fit")}>
          Clear search
        </button>
      )}
    </div>
  );
}
