import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";

export type SummaryRow = [label: string, value: string];

/** Turns named form fields into rows and leaves out the empty ones. */
export const summaryRows = (form: HTMLFormElement, labels: Record<string, string>): SummaryRow[] => {
  const data = new FormData(form);
  return Object.entries(labels)
    .map(([name, label]) => [label, String(data.get(name) ?? "").trim()] as SummaryRow)
    .filter(([, value]) => value);
};

/** Shown after an enquiry form is completed. Used by the enquiry page and the short form. */
export function EnquirySummary({ rows, onEdit }: { rows: SummaryRow[]; onEdit: () => void }) {
  return (
    <div role="status">
      <dl className="mb-5 divide-y divide-line border-y border-line">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]">
            <dt className="text-sm text-body">{label}</dt>
            <dd className="whitespace-pre-wrap break-words font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <Notice>
        Preview only: this enquiry has not been sent. Sending will work once the form is connected. For now, please call
        or email us.
      </Notice>
      <Button variant="outline" className="mt-5" onClick={onEdit}>
        Edit details
      </Button>
    </div>
  );
}
