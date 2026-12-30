"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Collapse } from "@/components/ui/collapse";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { saveEnquiryNote } from "@/lib/enquiry-note";

interface QuickQuestionProps {
  title: string;
  question: string;
  /** First line of the note, e.g. the page it comes from. */
  subject: string;
  enquiryHref: string;
}

/** Closed bar with one question. The answer goes along to the enquiry form. */
export function QuickQuestion({ title, question, subject, enquiryHref }: QuickQuestionProps) {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("");
  const id = useId();

  return (
    <div className="wrap">
      <div className="border-b border-[#d1dee4] py-3.5">
        <div className="overflow-hidden rounded-card border-l-[3px] border-[#ce4718] bg-[#f1f5f6] px-4 md:px-5">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
            className="flex min-h-[55px] w-full items-center justify-between gap-4 text-left font-bold leading-[1.35] text-[#153347] hover:text-brand-dark"
          >
            {title}
            <Icon
              name="plus"
              className={cn("size-[18px] text-brand transition-transform duration-500", open && "rotate-[225deg]")}
            />
          </button>
          <Collapse open={open} id={id}>
            <div className="grid items-end gap-x-4 gap-y-3 px-px pb-4 md:grid-cols-[1fr_auto]">
              <label className="text-[15px] leading-[1.55] text-[#092638]">
                {question}
                <input
                  type="text"
                  maxLength={200}
                  autoComplete="off"
                  placeholder="Add a short note without confidential details"
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  className="mt-1.5 h-12 w-full rounded-[3px] border border-[#b5c4cc] bg-white px-3 text-base text-ink -outline-offset-1"
                />
              </label>
              <Button
                href={enquiryHref}
                onClick={() => saveEnquiryNote([subject, question, answer.trim()].filter(Boolean).join("\n"))}
                className="justify-self-start px-5!"
              >
                Prepare enquiry →
              </Button>
            </div>
          </Collapse>
        </div>
      </div>
    </div>
  );
}
