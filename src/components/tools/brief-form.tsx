"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Field } from "@/components/ui/field";
import { RequiredProgress } from "@/components/ui/required-progress";
import { SelectField } from "@/components/ui/select-field";
import { TextLink, textLinkClass } from "@/components/ui/text-link";
import { saveEnquiryNote } from "@/lib/enquiry-note";
import { quoteFor, routes } from "@/lib/routes";
import { clearJob, jobFields, readJob } from "@/lib/workpiece-job";
import type { ToolModel } from "@/types/catalogue";

const fields = [
  { label: "Component", name: "component", required: true, maxLength: 100, placeholder: "Bearing ring" },
  { label: "Material", name: "material", maxLength: 80, placeholder: "Alloy steel" },
  { label: "Maximum dimensions (mm)", name: "size", maxLength: 100, placeholder: "Diameter × length" },
  { label: "Maximum weight (kg)", name: "weight", type: "number", min: 0, step: "any" },
  {
    label: "Required operations",
    name: "operations",
    required: true,
    maxLength: 180,
    placeholder: "Facing, boring, finishing",
  },
  { label: "Target quantity per month", name: "quantity", type: "number", min: 1 },
  { label: "Workholding preference", name: "workholding", maxLength: 100, placeholder: "Chuck or fixture" },
  { label: "Control or automation needs", name: "control", maxLength: 100 },
];
const required = fields.filter((field) => field.required).map(({ name }) => name);

const RECOMMEND = "Engineering to recommend";
const DRAFT = "machine-brief";
type Draft = Record<string, string>;

/** Answers kept for this browser tab, so Back does not lose them. */
function readDraft(): Draft {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT) ?? "{}");
  } catch {
    return {};
  }
}
function saveDraft(draft: Draft | null) {
  try {
    if (draft) sessionStorage.setItem(DRAFT, JSON.stringify(draft));
    else sessionStorage.removeItem(DRAFT);
  } catch {
    // Storage is off: the answers stay on this page only.
  }
}

/** Answers to start with: the job from "Find by workpiece", then what was typed here for the same job. */
function startValues(): Draft {
  const job = readJob();
  const draft = readDraft();
  const source = job ? JSON.stringify(job) : "";
  return (draft.source ?? "") === source ? draft : { ...(job && jobFields(job)), source };
}

/** Details of a part and the machine to start from. They go along to the enquiry form. */
export function BriefForm({ models }: { models: ToolModel[] }) {
  const router = useRouter();
  const asked = useSearchParams().get("model");
  const [start, setStart] = useState(startValues);
  /** Empty until the visitor chooses a machine. */
  const [modelId, setModelId] = useState(
    () => models.find(({ id, code }) => id === (asked ?? start.model) || code === asked)?.id ?? "",
  );
  const [filled, setFilled] = useState(() => required.filter((name) => start[name]));
  const form = useRef<HTMLFormElement>(null);

  const model = models.find(({ id }) => id === modelId);
  const next = required.find((name) => !filled.includes(name));

  const keep = (model = modelId) => {
    const data = new FormData(form.current!);
    const answers = Object.fromEntries(fields.map(({ name }) => [name, String(data.get(name) ?? "")]));
    setFilled(required.filter((name) => answers[name].trim()));
    saveDraft({ ...answers, model, source: start.source ?? "" });
  };

  const reset = () => {
    clearJob();
    saveDraft(null);
    setModelId("");
    setFilled([]);
    setStart({ cleared: String(Date.now()) });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = fields.flatMap(({ name, label }) => {
      const value = String(data.get(name) ?? "").trim();
      return value ? `${label} — ${value}` : [];
    });
    saveEnquiryNote([`Machine — ${model?.code ?? RECOMMEND}`, ...lines].join("\n"));
    router.push(model ? quoteFor(model.code, "engineering") : routes.engineeringEnquiry);
  };

  return (
    <div className="grid items-start gap-9 lg:grid-cols-[2fr_1fr] lg:gap-[52px]">
      <form ref={form} onSubmit={submit} onInput={() => keep()} className="max-md:px-3">
        <SelectField
          label="Starting machine"
          value={modelId}
          onChange={(event) => {
            setModelId(event.target.value);
            keep(event.target.value);
          }}
        >
          <option value="">{RECOMMEND}</option>
          {models.map(({ id, code, title, division }) => (
            <option key={id} value={id}>
              {code} {title} · {division}
            </option>
          ))}
        </SelectField>
        <div key={start.cleared} className="mt-[22px] grid gap-3.5 sm:grid-cols-2 [&_input]:h-[51px]">
          {fields.map((field) => (
            <Field key={field.name} autoComplete="off" defaultValue={start[field.name]} {...field} />
          ))}
        </div>
        <RequiredProgress
          filled={filled.length}
          total={required.length}
          onNext={
            next
              ? () => {
                  const field = form.current?.elements.namedItem(next);
                  if (field instanceof HTMLElement) field.focus();
                }
              : undefined
          }
        />
        <div className="mt-[22px] flex flex-wrap items-center gap-x-6 gap-y-2">
          <Button type="submit">Continue to enquiry</Button>
          <button type="button" onClick={reset} className={textLinkClass}>
            Reset brief
          </button>
        </div>
        <p className="mt-4 text-sm leading-[1.61] text-[#526576]">
          * Required fields. This planning brief stays in memory. Configuration and availability require engineering
          confirmation.
        </p>
      </form>

      <aside className="rounded-card border border-[#cedde2] bg-[#f0f4f7] p-6 md:p-[46px]">
        <Eyebrow className="text-[11.5px]">Selected model</Eyebrow>
        <div aria-live="polite">
          <h3 className="mb-[22px] mt-[37px] text-balance text-[clamp(20px,1.33vw,23.4px)] font-bold leading-[1.22] tracking-[-0.031em]">
            {model ? `${model.code} ${model.title}` : RECOMMEND}
          </h3>
          {model ? (
            <>
              <dl>
                {[
                  ["Family", model.family],
                  ["Codes", model.code],
                ].map(([name, value]) => (
                  <div key={name} className="border-t border-[#d6dfe5] py-2.5">
                    <dt className="mb-[3px] text-xs leading-normal text-[#4a6074]">{name}</dt>
                    <dd className="text-[15px] font-bold leading-normal">{value}</dd>
                  </div>
                ))}
              </dl>
              <TextLink href={model.href} className="mt-6">
                View machine
              </TextLink>
            </>
          ) : (
            <p className="leading-[1.6] text-[#4a6074]">
              Describe the workpiece. Our engineers will suggest a suitable machine.
            </p>
          )}
        </div>
        <div className="mt-8 border-t border-[#bccdd7] pt-[30px]">
          <p className="text-[17px] leading-[1.72] text-[#555958] md:text-[19px] md:leading-[1.72]">
            Unsure which machine to start with?
          </p>
          <TextLink href={routes.machineSelector} className="mt-1.5">
            Choose by machine family
          </TextLink>
        </div>
      </aside>
    </div>
  );
}
