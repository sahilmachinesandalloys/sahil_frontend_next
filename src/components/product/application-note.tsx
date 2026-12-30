"use client";

import { useState } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Collapse } from "@/components/ui/collapse";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { TabButton } from "@/components/ui/tab-button";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import type { MachineCardData } from "@/types/catalogue";
import { CompareButton } from "./compare-button";

interface ApplicationNoteProps {
  model: MachineCardData;
  /** Other sizes of the family, with their main specifications. */
  others: MachineCardData[];
  context: string;
  focus: { label: string; question: string; points: string[] };
  /** Leaves out the fold with more fields, for pages that explain the details further down. */
  compact?: boolean;
}

const input = "min-h-[2.75rem] w-full rounded-[3px] border border-[#b5c4cc] bg-white px-3 text-base font-normal";

const viewButton =
  "min-h-11 rounded-sm border px-2.5 text-[13px] font-semibold tracking-[-0.012em] transition-colors sm:min-h-10 sm:px-4 sm:text-sm";

function SizeComparison({ model, others }: Pick<ApplicationNoteProps, "model" | "others">) {
  const [otherId, setOtherId] = useState(others[0].id);
  const other = others.find((item) => item.id === otherId)!;
  const show = (item: MachineCardData, label: string) => {
    const spec = item.specs.find((entry) => entry.label === label);
    return !spec ? "—" : spec.review ? "Engineering review" : spec.value;
  };

  return (
    <div className="mt-3 motion-safe:animate-rise">
      <table className="w-full table-fixed text-left text-[13px] leading-[1.3] sm:text-sm sm:leading-[1.3]">
        <thead className="border-b border-[#ccdae1] bg-white">
          <tr>
            <th
              scope="col"
              className="w-[33%] px-1.5 text-[10px] uppercase tracking-[0.1em] text-brand-dark sm:w-[38.5%] sm:text-[11px]"
            >
              Specifications
            </th>
            <th scope="col" className="px-1.5 font-bold">
              {model.code}
            </th>
            <th scope="col" className="px-1.5 py-[7px] font-normal">
              <Select
                aria-label="Compare with"
                value={otherId}
                onChange={(event) => setOtherId(event.target.value)}
                className="[&_select]:min-h-[41px] max-sm:[&_select]:pl-1.5 max-sm:[&_select]:pr-7"
              >
                {others.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.code}
                  </option>
                ))}
              </Select>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#ccdae1] border-b border-[#ccdae1]">
          {model.specs.slice(0, 3).map(({ label }) => (
            <tr key={label}>
              <th scope="row" className="px-1.5 py-[7px] font-normal">
                {label}
              </th>
              <td className="px-1.5 py-[7px] font-bold">{show(model, label)}</td>
              <td className="px-1.5 py-[7px] font-bold">{show(other, label)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <CompareButton
        key={otherId}
        familyId={model.familyId}
        ids={[model.id, otherId]}
        label="Full comparison →"
        className="min-h-11 text-sm font-bold text-brand-dark underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
      />
    </div>
  );
}

/** What to check about the workpiece, with one question for Engineering and a quick size comparison. */
export function ApplicationNote({ model, others, context, focus, compact }: ApplicationNoteProps) {
  const { code } = model;
  const [view, setView] = useState<"part" | "sizes">("part");
  const [note, setNote] = useState("");
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState<Record<string, string>>({});
  const checks = focus.points.map((point) => point.toLowerCase()).join(", ");
  const filled = focus.points.filter((point) => details[point]?.trim()).map((point) => `${point}: ${details[point]}`);
  const message = [
    `Please review ${code} for my workpiece.`,
    note.trim(),
    ...(filled.length ? filled : [`Check ${checks}.`]),
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="application" className="border-b border-[#ccdae1] bg-[#edf3f6] py-[1.15rem]">
      <div className="wrap">
        <SectionHeading
          size="compact"
          align="start"
          eyebrowClassName="tracking-[0.106em]"
          eyebrow={`Application / ${code}`}
          title={focus.label}
        >
          {others.length > 0 ? (
            <div role="group" aria-label="View" className="flex gap-1.5 sm:mt-[13px]">
              {(
                [
                  ["part", "Part review"],
                  ["sizes", "Compare sizes"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={view === id}
                  onClick={() => setView(id)}
                  className={cn(
                    viewButton,
                    view === id ? "border-navy bg-navy text-white" : "border-[#c6d2d9] bg-white hover:border-navy",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex gap-1.5 sm:mt-[13px]">
              <span className={cn(viewButton, "flex items-center border-navy bg-navy text-white")}>Part review</span>
              <TabButton tab="documents" className={cn(viewButton, "border-[#c6d2d9] bg-white hover:border-navy")}>
                Documents
              </TabButton>
            </div>
          )}
        </SectionHeading>
        {view === "sizes" ? (
          <SizeComparison model={model} others={others} />
        ) : (
          <div className="motion-safe:animate-rise">
            <p className="mt-2.5 text-[0.94rem] text-[#435968]">{focus.question}</p>
            <RevealGroup className="my-4 grid gap-x-5 gap-y-3 sm:grid-cols-3">
              {focus.points.map((point, i) => (
                <RevealItem key={point} className="border-t border-[#9fb4c0] pt-2.5 text-[0.94rem] font-bold">
                  <span className="mr-2 text-[0.69rem] text-brand-dark">{`0${i + 1}`}</span>
                  {point}
                </RevealItem>
              ))}
            </RevealGroup>
            <div className="grid items-end gap-3 sm:grid-cols-[1fr_auto]">
              <label className="text-sm font-semibold">
                Your workpiece or drawing reference
                <input
                  value={note}
                  maxLength={300}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Add a detail for Engineering"
                  className={cn(input, "mt-1.5 min-h-[3.05rem] font-semibold! placeholder:text-[#617484]")}
                />
              </label>
              <EnquiryButton
                kind="engineering"
                variant="primary"
                label={
                  <>
                    Ask Engineering <Icon name="arrowRight" />
                  </>
                }
                context={context}
                message={message}
              />
            </div>
          </div>
        )}

        {!compact && (
          <div className="mx-auto mt-3.5 overflow-hidden rounded-card border border-line bg-white lg:w-[90%]">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="flex min-h-14 w-full items-center justify-between gap-4 px-4 text-left font-semibold text-ink focus-visible:-outline-offset-2"
            >
              Prepare the engineering details for {code}
              <Icon
                name="plus"
                className={cn("text-brand transition-transform duration-500", open && "rotate-[225deg]")}
              />
            </button>
            <Collapse open={open}>
              <div className="px-4 pb-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  {focus.points.map((point, i) => (
                    <label key={point} className="text-[0.94rem] font-semibold">
                      <span className="mr-2 text-brand-dark">{`0${i + 1}`}</span>
                      {point}
                      <input
                        value={details[point] ?? ""}
                        maxLength={75}
                        placeholder="Add a value and unit or note"
                        onChange={(event) => setDetails({ ...details, [point]: event.target.value })}
                        className={cn(input, "mt-1.5")}
                      />
                    </label>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-body">
                  {focus.question}
                  <EnquiryButton
                    kind="engineering"
                    label="Include in my enquiry →"
                    className="min-h-10 font-bold text-brand-dark hover:underline"
                    context={context}
                    message={message}
                  />
                </div>
              </div>
            </Collapse>
          </div>
        )}
      </div>
    </section>
  );
}
