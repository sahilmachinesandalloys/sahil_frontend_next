"use client";

import { Icon } from "@/components/ui/icon";
import { quickTypes } from "@/data/enquiry";
import { cn } from "@/lib/cn";
import { focusField, steps, useEnquiry } from "./enquiry-context";

/** Four shortcuts in the page banner. */
export function EnquiryShortcuts() {
  const { type, setTypeId } = useEnquiry();
  return (
    <div role="group" aria-label="What do you need?" className="grid grid-cols-2 gap-2">
      {quickTypes.map((item) => {
        const active = item.id === type.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => {
              setTypeId(item.id);
              document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
            }}
            className={cn(
              "flex min-h-[45px] items-center justify-between rounded-md border px-2.5 text-left text-sm md:min-h-[53px] md:px-4 md:text-[15px] font-bold transition-colors",
              active ? "border-white bg-white text-ink" : "border-white/40 bg-[#082336dd] hover:border-white",
            )}
          >
            {item.label} <Icon name="arrowDownRight" className="size-4 text-brand-soft" />
          </button>
        );
      })}
    </div>
  );
}

/** Progress bar under the banner. Each step jumps to its first empty field. */
export function EnquirySteps() {
  const { type, filled } = useEnquiry();
  const done = steps.map((step) => step.fields.every((name) => filled.includes(name)));

  return (
    <div className="border-b border-[#ccdae1] bg-white py-[13px]">
      <div className="wrap grid items-center gap-x-[2.6vw] gap-y-[13px] md:grid-cols-[10rem_1fr]">
        <div>
          <strong className="block text-[1.19rem] leading-[1.23] tracking-[-0.03em]">{type.status}</strong>
          <p role="status" className="text-[0.81rem] text-[#435968]">
            {done.filter(Boolean).length} of {steps.length} sections prepared
          </p>
        </div>
        <ol className="grid grid-cols-2 gap-1.5 md:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.label}>
              <button
                type="button"
                onClick={() => focusField(step.fields.find((name) => !filled.includes(name)) ?? step.fields[0])}
                className={cn(
                  "flex min-h-11 w-full items-center justify-center gap-2.5 rounded-md text-[13px] font-semibold transition-colors hover:bg-mist-deep md:min-h-10 md:text-sm",
                  done[i] ? "bg-[#e3f3ec]" : "bg-[#eff4f6]",
                )}
              >
                {done[i] ? (
                  <Icon name="check" className="size-4 text-[#006349]" />
                ) : (
                  <span className="text-[0.69rem] font-bold text-brand-dark">0{i + 1}</span>
                )}
                {step.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
