"use client";

import { useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Collapse } from "@/components/ui/collapse";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { saveEnquiryNote } from "@/lib/enquiry-note";

const START = "Keep confidential drawing details out of this preview.";

interface ProjectNotesProps {
  /** Small line above the title. */
  eyebrow: string;
  title: string;
  /** `hint` is the text inside the field, or the question above it when `questions` is set. */
  fields: { name: string; hint: string }[];
  /** Shows each hint as a question on a card. */
  questions?: boolean;
  /** Shows each hint as a point to tick off. */
  checks?: boolean;
  /** Slim bar that starts closed. The large version starts open on wide screens. */
  slim?: boolean;
  /** Starts closed in the normal size. */
  closed?: boolean;
  /** Leaves the names of the fields out of the closed bar. */
  hideNames?: boolean;
  /** First line of the notes, e.g. "Railways · Wheelset machining · CNC Surface Wheel Lathes". */
  subject: string;
  /** Enquiry form that receives the notes. */
  enquiryHref: string;
}

/** Short notes about a job, or points to tick off. They can be saved as a text file or carried to the enquiry form. */
export function ProjectNotes({
  eyebrow,
  title,
  fields,
  questions,
  checks,
  slim,
  closed = slim,
  hideNames,
  subject,
  enquiryHref,
}: ProjectNotesProps) {
  const [open, setOpen] = useState(!closed);
  /** Until the page is ready, CSS hides the open panel on phones. */
  const [ready, setReady] = useState(false);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [status, setStatus] = useState(START);
  const panelId = useId();
  const addLabel = checks ? "Checklist" : questions ? "Notes" : "Add details";

  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setOpen(false);
    setReady(true);
  }, []);

  const filled = fields.filter(({ name }) => notes[name]?.trim());
  const lines = checks
    ? fields.map(({ name, hint }) => `${notes[name] ? "Ready" : "To prepare"} — ${name} · ${hint}`)
    : filled.map(({ name }) => `${name} — ${notes[name].trim()}`);
  const text = [subject, ...lines].join("\n");

  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "sahil-project-notes.txt";
    link.click();
    // Some browsers read the file a moment after the click.
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Download requested. Nothing has been submitted.");
  };

  return (
    <section
      aria-label={title}
      className={cn("border-b border-[#ccdae1] bg-white py-4", slim ? "md:py-[13px]" : "md:py-[1.8vw]")}
    >
      <div className="wrap">
        <div className="flex min-h-[58px] items-center justify-between gap-2.5 md:gap-[18px]">
          <div className="mr-auto">
            <Eyebrow line className="leading-[1.35]! max-md:text-[10px]">
              {eyebrow}
            </Eyebrow>
            <h2
              className={cn(
                "text-balance text-lg font-bold leading-[1.1] tracking-[-0.041em] md:leading-[1.1]",
                slim ? "mt-[3px] md:text-[clamp(18px,1.49vw,26.3px)]" : "mt-1.5 md:text-[clamp(21px,1.89vw,2.2rem)]",
              )}
            >
              {title}
            </h2>
          </div>
          {closed && !open && !hideNames && (
            <p aria-hidden="true" className="flex divide-x divide-[#ced8e0] text-sm text-[#415566] max-lg:hidden">
              {fields.map(({ name }) => (
                <span key={name} className="px-3.5 first:border-l first:border-[#ced8e0]">
                  {name}
                </span>
              ))}
            </p>
          )}
          <span aria-live="polite" className="text-sm font-semibold text-[#41596b] max-md:sr-only">
            {filled.length} / {fields.length}
          </span>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen(!open)}
            className={cn(
              "flex min-h-11 shrink-0 items-center gap-2.5 rounded-sm border px-2.5 text-[13px] font-semibold transition-colors md:px-4 md:text-sm",
              open
                ? "border-[#c6d2d9] bg-white hover:border-ink"
                : "border-[#07253c] bg-[#07253c] text-white hover:bg-ink",
            )}
          >
            <Icon name={checks ? "check" : "file"} className="size-5 max-md:hidden" />
            {open ? <span className={ready ? "" : "max-md:hidden"}>Close</span> : addLabel}
            {open && !ready && <span className="md:hidden">{addLabel}</span>}
          </button>
        </div>

        <div className={ready ? "" : "max-md:hidden"}>
          <Collapse open={open} id={panelId}>
            <div
              className={cn(
                "grid gap-2.5 pt-4 pb-2 md:gap-3.5",
                checks ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3",
              )}
            >
              {checks &&
                fields.map(({ name, hint }) => (
                  <label
                    key={name}
                    className="cursor-pointer rounded-card border-t-2 border-[#13476a] bg-[#f2f6f8] px-[18px] py-4 transition-colors has-checked:bg-[#e3eef4]"
                  >
                    <span className="flex items-center gap-2.5 font-bold leading-[1.44] tracking-[-0.012em]">
                      <input
                        type="checkbox"
                        checked={Boolean(notes[name])}
                        onChange={(event) => setNotes({ ...notes, [name]: event.target.checked ? "Ready" : "" })}
                        className="size-[21px] accent-[#13476a]"
                      />
                      {name}
                    </span>
                    <span className="mb-1 mt-[9px] block text-[15px] font-medium leading-[1.42] text-[#435968]">
                      {hint}
                    </span>
                  </label>
                ))}
              {!checks &&
                fields.map(({ name, hint }, i) => (
                  <label
                    key={name}
                    className={cn(
                      "block",
                      questions ? "rounded-card border-t-2 border-[#13476a] bg-[#f2f6f8] px-[18px] py-4" : "px-px",
                    )}
                  >
                    <span className="mb-2 flex items-center gap-2.5 font-bold leading-[1.44] tracking-[-0.012em]">
                      <small className="text-[10px] tracking-[0.1em] text-brand-dark md:text-[11px]">0{i + 1}</small>
                      {name}
                    </span>
                    {questions && (
                      <span className="mb-[9px] block text-[15px] font-medium leading-[1.42] text-[#435968]">
                        {hint}
                      </span>
                    )}
                    <input
                      type="text"
                      maxLength={150}
                      autoComplete="off"
                      placeholder={questions ? "Your note" : hint}
                      value={notes[name] ?? ""}
                      onChange={(event) => setNotes({ ...notes, [name]: event.target.value })}
                      className={cn(
                        "h-11 w-full border-[#a7bac5] text-base -outline-offset-1 md:text-[15px]",
                        questions ? "border-b bg-transparent" : "rounded-sm border bg-white px-3",
                      )}
                    />
                  </label>
                ))}
            </div>
            <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-2", slim && "pb-2")}>
              <p role="status" className="mr-auto text-[13px] leading-[1.44] text-[#455d6b] max-md:w-full">
                {status}
              </p>
              <button
                type="button"
                onClick={download}
                className="min-h-11 text-sm font-semibold text-brand-dark underline decoration-brand-dark/30 underline-offset-4 hover:decoration-brand-dark"
              >
                Save notes ↓
              </button>
              <Button
                href={enquiryHref}
                onClick={() => saveEnquiryNote(text)}
                className="px-5! max-md:px-3.5! max-md:text-[13px]!"
              >
                Prepare enquiry →
              </Button>
            </div>
          </Collapse>
        </div>
      </div>
    </section>
  );
}
