"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Notice } from "@/components/ui/notice";
import { RequiredProgress } from "@/components/ui/required-progress";
import { Select } from "@/components/ui/select";
import { TextLink, textLinkClass } from "@/components/ui/text-link";
import { enquiryGroups, enquiryTypes } from "@/data/enquiry";
import { useCatalogue } from "@/hooks/use-catalogue";
import { cn } from "@/lib/cn";
import { takeEnquiryNote } from "@/lib/enquiry-note";
import { routes, subjectLines } from "@/lib/routes";
import { clearJob, jobLines, readJob } from "@/lib/workpiece-job";
import { focusField, requiredFields, useEnquiry } from "./enquiry-context";
import { EnquirySummary, summaryRows, type SummaryRow } from "./enquiry-summary";

/** Enquiry form. The type and model come from the address or from the banner. */
export function EnquiryForm() {
  const { type, setTypeId, model: askedModel, filled, setFilled } = useEnquiry();
  const catalogue = useCatalogue();
  const form = useRef<HTMLFormElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const [model, setModel] = useState("");
  const [family, setFamily] = useState("");
  const [review, setReview] = useState<SummaryRow[] | null>(null);
  /** Text from "Find by workpiece" in the requirements, so it can be taken out again. */
  const [jobText, setJobText] = useState("");
  const support = type.group === "Customer Support";

  const count = useCallback(() => {
    const data = new FormData(form.current!);
    setFilled(requiredFields.filter((name) => String(data.get(name) ?? "").trim()));
  }, [setFilled]);

  const choose = useCallback(
    (code: string) => {
      const record = catalogue?.models.find((item) => item.code === code);
      const range = catalogue?.families.find((item) => item.id === (record?.familyId ?? code) || item.name === code);
      // An enquiry about a whole family names no model.
      setModel(!record && range ? "" : code);
      setFamily(range?.name ?? "");
    },
    [catalogue],
  );

  // The model named in the address, and a note typed on the product page.
  useEffect(() => {
    if (askedModel) choose(askedModel);
  }, [askedModel, choose]);
  useEffect(() => {
    const note = takeEnquiryNote();
    const field = form.current?.elements.namedItem("requirements");
    const address = new URLSearchParams(window.location.search);
    const machineEnquiry = ["quotation", "engineering"].includes(address.get("type") ?? "quotation");
    // The page the visitor comes from says more than a workpiece described earlier.
    const known = note || subjectLines(address).join("\n");
    const job = machineEnquiry && !known ? readJob() : null;
    const text = known || (job ? jobLines(job).join("\n") : "");
    if (text && field instanceof HTMLTextAreaElement && !field.value) {
      field.value = text;
      if (job) setJobText(text);
    }
    count();
  }, [count]);
  useEffect(() => {
    if (review) summary.current?.focus();
  }, [review]);

  const resetJob = () => {
    clearJob();
    const field = form.current?.elements.namedItem("requirements");
    if (field instanceof HTMLTextAreaElement) field.value = field.value.replace(jobText, "").trim();
    setJobText("");
    count();
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReview([
      ["Enquiry type", type.label],
      ...summaryRows(event.currentTarget, {
        company: "Company",
        person: "Contact person",
        email: "Email",
        phone: "Phone",
        country: "Country / Region",
        family: "Machine family",
        model: "Machine / Model",
        detail: type.detail.label,
        serial: "Serial number",
        timeline: "Purchase timeline",
        requirements: "Requirements",
      }),
    ]);
  };

  const nextField = requiredFields.find((name) => !filled.includes(name));

  return (
    <div>
      <Notice className="mb-3 border-l-[3px]! border-[#c7450d]! px-3.5! text-sm! leading-[1.4] text-[#613014]!">
        <strong className="font-semibold">
          Private preview · Use sample details. This form prepares a draft only.
        </strong>
      </Notice>
      {/* TODO: send the enquiry to email, a CRM or an API once it is chosen. */}
      <form
        id="enquiry-form"
        ref={form}
        onSubmit={submit}
        onChange={count}
        hidden={review !== null}
        className="px-3 pb-4 md:px-0"
      >
        <div
          role="group"
          aria-label="Department"
          className="grid grid-cols-2 gap-0.5 overflow-hidden rounded-t-lg border-b border-[#b2c2ca] md:grid-cols-4"
        >
          {enquiryGroups.map((group) => {
            const active = group === type.group;
            return (
              <button
                key={group}
                type="button"
                aria-pressed={active}
                onClick={() => !active && setTypeId(enquiryTypes.find((item) => item.group === group)!.id)}
                className={cn(
                  "min-h-11 border-b-[3px] px-1 text-left text-[13px] font-bold transition-colors focus-visible:-outline-offset-2 md:px-2.5 md:text-sm",
                  active ? "border-brand bg-navy text-white" : "border-transparent bg-[#f0f4f6] hover:bg-mist-deep",
                )}
              >
                {group}
              </button>
            );
          })}
        </div>
        {!support && (
          <div className="mt-[7px] grid items-center gap-x-[18px] gap-y-[5px] sm:grid-cols-[1fr_auto]">
            <Select
              aria-label="Choose a model"
              className="[&_select]:min-h-[51px] [&_select]:text-base"
              value={model}
              onChange={(event) => choose(event.target.value)}
            >
              <option value="">I know the model…</option>
              {model && !catalogue?.models.some((item) => item.code === model) && <option>{model}</option>}
              {catalogue?.models.map((item) => (
                <option key={item.id} value={item.code}>
                  {item.code}
                </option>
              ))}
            </Select>
            <TextLink href={routes.findByWorkpiece} className="w-fit text-[15px]! text-[#b3390a]!">
              Help me choose →
            </TextLink>
          </div>
        )}
        <div className="mt-[21px] grid gap-x-4 gap-y-3.5 sm:grid-cols-2 [&_select]:min-h-[47px] [&_select]:rounded [&_select]:border-[#c7cdce] [&_select]:bg-[#fcfcfb] [&_select]:text-base">
          <label className="text-sm font-bold leading-[1.55]">
            Enquiry type <span className="text-brand-dark">*</span>
            <Select
              value={type.id}
              onChange={(event) => setTypeId(event.target.value)}
              className="mt-[7px] font-normal"
            >
              {enquiryTypes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </Select>
          </label>
          <Field label="Company name" name="company" required maxLength={150} autoComplete="organization" />
          <Field label="Contact person" name="person" required maxLength={100} autoComplete="name" />
          <Field label="Email address" name="email" type="email" required maxLength={180} autoComplete="email" />
          <Field
            label="Phone number"
            name="phone"
            type="tel"
            required
            maxLength={28}
            pattern="[0-9+\-\s\(\)]{6,}"
            title="Enter a phone number"
            autoComplete="tel"
          />
          <Field label="Country / Region" name="country" required maxLength={100} autoComplete="country-name" />
          <Field
            label="Machine family"
            name="family"
            maxLength={150}
            value={family}
            onChange={(event) => setFamily(event.target.value)}
          />
          <Field
            label="Machine / Model"
            name="model"
            maxLength={220}
            value={model}
            onChange={(event) => setModel(event.target.value)}
          />
          <Field
            key={type.id}
            label={type.detail.label}
            name="detail"
            maxLength={160}
            placeholder={type.detail.placeholder}
          />
          {support && <Field label="Sahil machine serial number" name="serial" maxLength={100} />}
          {type.id === "financing" && <Field label="Purchase timeline" name="timeline" maxLength={120} />}
          <Field
            multiline
            wide
            className="h-[100px]"
            label="Describe your requirements"
            name="requirements"
            required
            maxLength={3000}
            placeholder={type.text}
          />
        </div>
        {jobText && (
          <p className="mt-2 flex flex-wrap items-center gap-x-4 text-sm text-[#526576]">
            Your workpiece details are included.
            <button type="button" onClick={resetJob} className={cn(textLinkClass, "min-h-9")}>
              Clear workpiece
            </button>
          </p>
        )}
        <p className="mb-[17px] mt-[22px] text-sm leading-[1.61] text-[#526576]">
          Keep drawings and confidential data out of this draft. Arrange secure transfer directly with Sahil.
        </p>
        <label className="flex items-start gap-3 text-[15px] leading-[1.55]">
          <input type="checkbox" name="consent" required className="mt-0.5 size-[19px] shrink-0 accent-brand" />
          <span>
            I agree to the use of my details to respond to this enquiry under the{" "}
            <Link href={routes.privacy} className="underline">
              Privacy Policy
            </Link>
            . <span className="text-brand-dark">*</span>
          </span>
        </label>
        <label className="mt-[17px] flex items-start gap-3 text-[15px] leading-[1.55]">
          <input type="checkbox" name="updates" className="mt-0.5 size-[19px] shrink-0 accent-brand" />I would also like
          product and event updates.
        </label>
        <RequiredProgress
          filled={filled.length}
          total={requiredFields.length}
          onNext={nextField ? () => focusField(nextField) : undefined}
        />
        <Button type="submit" className="mt-4">
          Review enquiry
        </Button>
        <p className="mt-4 text-sm leading-[1.61] text-[#526576]">
          * Required fields. This preview keeps your draft on this page. Nothing is sent.
        </p>
      </form>

      {review && (
        <div
          ref={summary}
          tabIndex={-1}
          className="mt-3 rounded-card border border-line bg-white p-5 outline-none motion-safe:animate-rise md:p-7"
        >
          <h3 className="mb-4 text-heading font-bold">Review your enquiry</h3>
          <EnquirySummary rows={review} onEdit={() => setReview(null)} />
        </div>
      )}
    </div>
  );
}
