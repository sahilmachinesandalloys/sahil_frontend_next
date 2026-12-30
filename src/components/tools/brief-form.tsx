"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Field } from "@/components/ui/field";
import { RequiredProgress } from "@/components/ui/required-progress";
import { SelectField } from "@/components/ui/select-field";
import { TextLink } from "@/components/ui/text-link";
import { saveEnquiryNote } from "@/lib/enquiry-note";
import { quoteFor, routes } from "@/lib/routes";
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

/** Details of a part and the machine to start from. They go along to the enquiry form. */
export function BriefForm({ models }: { models: ToolModel[] }) {
  const router = useRouter();
  const asked = useSearchParams().get("model");
  const [modelId, setModelId] = useState(
    () => (models.find(({ id, code }) => id === asked || code === asked) ?? models[0]).id,
  );
  const [filled, setFilled] = useState<string[]>([]);
  const form = useRef<HTMLFormElement>(null);

  const model = models.find(({ id }) => id === modelId)!;
  const next = required.find((name) => !filled.includes(name));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = fields.flatMap(({ name, label }) => {
      const value = String(data.get(name) ?? "").trim();
      return value ? `${label} — ${value}` : [];
    });
    saveEnquiryNote(lines.join("\n"));
    router.push(quoteFor(model.code, "engineering"));
  };

  return (
    <div className="grid items-start gap-9 lg:grid-cols-[2fr_1fr] lg:gap-[52px]">
      <form
        ref={form}
        onSubmit={submit}
        onInput={(event) => {
          const data = new FormData(event.currentTarget);
          setFilled(required.filter((name) => String(data.get(name) ?? "").trim()));
        }}
        className="max-md:px-3"
      >
        <SelectField label="Starting machine" value={modelId} onChange={(event) => setModelId(event.target.value)}>
          {models.map(({ id, code, title, division }) => (
            <option key={id} value={id}>
              {code} {title} · {division}
            </option>
          ))}
        </SelectField>
        <div className="mt-[22px] grid gap-3.5 sm:grid-cols-2 [&_input]:h-[51px]">
          {fields.map((field) => (
            <Field key={field.name} autoComplete="off" {...field} />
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
        <Button type="submit" className="mt-[22px]">
          Continue to enquiry
        </Button>
        <p className="mt-4 text-sm leading-[1.61] text-[#526576]">
          * Required fields. This planning brief stays in memory. Configuration and availability require engineering
          confirmation.
        </p>
      </form>

      <aside className="rounded-card border border-[#cedde2] bg-[#f0f4f7] p-6 md:p-[46px]">
        <Eyebrow className="text-[11.5px]">Selected model</Eyebrow>
        <div aria-live="polite">
          <h3 className="mb-[22px] mt-[37px] text-balance text-[clamp(20px,1.33vw,23.4px)] font-bold leading-[1.22] tracking-[-0.031em]">
            {model.code} {model.title}
          </h3>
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
