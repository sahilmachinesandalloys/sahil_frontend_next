import { company } from "@/data/company";
import { CtaBand } from "./cta-band";

/** Closing band of pages that are not about one machine: call the sales team. */
export function SalesCta() {
  return (
    <CtaBand
      eyebrow="SURAJ / Batala, India"
      title="What are you machining?"
      text="Tell us about the part, the operation and the size of the job."
      actions={
        <a href={company.phone.href} className="btn-primary inline-flex">
          Talk to sales ↗
        </a>
      }
    />
  );
}
