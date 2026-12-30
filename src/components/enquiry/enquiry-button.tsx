"use client";

import { useState } from "react";
import { DialogButton, type DialogButtonProps } from "@/components/ui/dialog-button";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { jobLines, readJob } from "@/lib/workpiece-job";
import { EnquirySummary, summaryRows, type SummaryRow } from "./enquiry-summary";

const kinds = {
  quotation: { title: "Request quotation", team: "Sales" },
  engineering: { title: "Engineering enquiry", team: "Sales · Engineering review" },
  custom: { title: "Custom machine enquiry", team: "Sales" },
  drawing: { title: "Request a GA drawing", team: "Sales · Engineering review" },
} as const;

export type EnquiryKind = keyof typeof kinds;

const labels = {
  person: "Name",
  company: "Company",
  email: "Email",
  phone: "Phone",
  country: "Country / Region",
  requirement: "Requirement",
};

function ShortForm({ context, team, message }: { context: string; team: string; message: string }) {
  const [review, setReview] = useState<SummaryRow[] | null>(null);
  // The dialog only opens in the browser, so the job of this tab can be read at once.
  const [requirement] = useState(() => {
    // Only where a machine is chosen, not for an accessory or a service.
    const job = /^\/(products\/machines|tools|industries|solutions)\//.test(window.location.pathname)
      ? readJob()
      : null;
    const lines = job ? jobLines(job).filter((line) => !message.includes(line)) : [];
    return [message, ...lines].filter(Boolean).join("\n");
  });

  return (
    <div className="p-5 md:p-7">
      <div className="mb-4 rounded-lg border-l-4 border-brand bg-sand px-4 py-3">
        <p className="text-sm text-body">Enquiry context · {team}</p>
        <p className="font-bold">{context}</p>
      </div>
      {/* TODO: send the enquiry once email, a CRM or an API is chosen. */}
      <form
        hidden={review !== null}
        onSubmit={(event) => {
          event.preventDefault();
          setReview(summaryRows(event.currentTarget, labels));
        }}
      >
        <p className="mb-4 text-sm text-body">Website preview. This form is not connected yet, so nothing is sent.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" name="person" required maxLength={100} autoComplete="name" placeholder="Full name" />
          <Field
            label="Company"
            name="company"
            required
            maxLength={150}
            autoComplete="organization"
            placeholder="Organisation"
          />
          <Field
            label="Email"
            name="email"
            type="email"
            required
            maxLength={180}
            autoComplete="email"
            placeholder="name@example.com"
          />
          <Field label="Phone (optional)" name="phone" type="tel" maxLength={28} autoComplete="tel" />
          <Field
            label="Country / Region"
            name="country"
            required
            maxLength={100}
            autoComplete="country-name"
            placeholder="Installation location"
          />
          <Field
            multiline
            wide
            rows={4}
            label="Requirement"
            name="requirement"
            required
            maxLength={3000}
            placeholder="Operation, material and workpiece dimensions"
            defaultValue={requirement}
          />
        </div>
        <label className="my-4 flex items-center gap-2.5 text-sm">
          <input type="checkbox" required className="size-4 shrink-0 accent-brand" />I agree to use these details for
          this enquiry.
        </label>
        <Button type="submit">Preview enquiry</Button>
      </form>
      {review && <EnquirySummary rows={review} onEdit={() => setReview(null)} />}
    </div>
  );
}

interface EnquiryButtonProps extends Pick<DialogButtonProps, "label" | "variant" | "icon" | "className" | "ariaLabel"> {
  kind?: EnquiryKind;
  /** Machine, family or category the enquiry is about. */
  context: string;
  message?: string;
}

/** Opens the short enquiry form with the machine already filled in. */
export function EnquiryButton({ kind = "quotation", context, message = "", ...button }: EnquiryButtonProps) {
  return (
    <DialogButton title={kinds[kind].title} {...button}>
      <ShortForm context={context} team={kinds[kind].team} message={message} />
    </DialogButton>
  );
}
