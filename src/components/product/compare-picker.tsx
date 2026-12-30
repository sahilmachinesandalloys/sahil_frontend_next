"use client";

import { useState } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { textLinkClass } from "@/components/ui/text-link";
import type { MachineCardData } from "@/types/catalogue";
import { cn } from "@/lib/cn";
import { CompareTable } from "./compare-table";

interface ComparePickerProps {
  models: MachineCardData[];
  family: string;
  /** Models ticked at first. */
  initial?: string[];
  /** Layout inside a dialog: boxes as wide as their text and a roomier table. */
  inDialog?: boolean;
}

/** Tick any models of a family and see all their specifications together. */
export function ComparePicker({ models, family, initial = [], inDialog }: ComparePickerProps) {
  const [ids, setIds] = useState(initial);
  const chosen = models.filter((model) => ids.includes(model.id));
  const toggle = (id: string) =>
    setIds((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

  return (
    <div>
      <fieldset
        className={
          inDialog
            ? "flex flex-wrap gap-x-4 gap-y-3"
            : "grid grid-cols-2 gap-2 md:grid-cols-[repeat(auto-fit,minmax(195px,1fr))]"
        }
      >
        <legend className="sr-only">Models to compare</legend>
        {models.map((model) => (
          <label
            key={model.id}
            className={cn(
              "flex cursor-pointer items-center rounded-card border bg-white transition-colors has-checked:border-brand has-checked:bg-[#fff3ee]",
              inDialog
                ? "min-h-[45px] gap-2 border-line px-3.5 text-[0.93rem]"
                : "min-h-[50px] gap-[7px] border-[#cfd6d6] px-2 text-sm font-semibold md:gap-3 md:px-[15px] md:text-[15px]",
            )}
          >
            <input
              type="checkbox"
              checked={ids.includes(model.id)}
              onChange={() => toggle(model.id)}
              className={cn("size-[18px] accent-brand", !inDialog && "mr-1")}
            />
            {model.code}
          </label>
        ))}
      </fieldset>
      <div className={cn("my-[18px] flex items-center", inDialog ? "gap-x-[21px]" : "gap-4")}>
        <button type="button" onClick={() => setIds(models.map((model) => model.id))} className={textLinkClass}>
          Select all
        </button>
        <button type="button" onClick={() => setIds([])} className={textLinkClass}>
          Clear
        </button>
        <p role="status" className={inDialog ? "text-[0.9rem] font-bold" : "ml-auto text-sm font-semibold text-body"}>
          {chosen.length} selected
        </p>
      </div>
      {chosen.length > 0 ? (
        <>
          <CompareTable models={chosen} roomy={inDialog} />
          <p className="mt-3 text-sm text-body">
            Preview data. Limits vary by configuration. Confirm the values with Engineering. A dash means no value is
            listed.
          </p>
        </>
      ) : (
        <p className="rounded-card border border-dashed border-[#bfc8c8] bg-[#f6f7f5] p-6 text-center leading-[1.61] text-body md:max-w-[45.5rem]">
          Select one or more models above to view their data.
        </p>
      )}
      <EnquiryButton
        variant="primary"
        label="Request quotation"
        className="mt-6"
        context={chosen.length ? `${family} · ${chosen.map((model) => model.code).join(", ")}` : family}
      />
    </div>
  );
}
