"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { TextLink } from "@/components/ui/text-link";
import { saveEnquiryNote } from "@/lib/enquiry-note";
import { routes } from "@/lib/routes";

interface FinancingFormProps {
  families: { name: string; models: { code: string; href: string; image: string }[] }[];
}

/** Choose a machine family and model. The enquiry form then opens with the model filled in. */
export function FinancingForm({ families }: FinancingFormProps) {
  const [family, setFamily] = useState(families[0]);
  const [model, setModel] = useState(families[0].models[0]);
  const label = "text-sm font-bold leading-[1.55]";
  const field = "mt-2 [&_select]:text-base [&_select]:font-normal";

  return (
    <div className="grid items-stretch gap-[18px] md:grid-cols-2 md:gap-[52px]">
      <div className="grid content-center gap-5 max-md:px-3">
        <label className={label}>
          Machine family
          <Select
            value={family.name}
            onChange={(event) => {
              const next = families.find(({ name }) => name === event.target.value)!;
              setFamily(next);
              setModel(next.models[0]);
            }}
            className={field}
          >
            {families.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
        </label>
        <label className={label}>
          Machine model
          <Select
            value={model.href}
            onChange={(event) => setModel(family.models.find(({ href }) => href === event.target.value)!)}
            className={field}
          >
            {family.models.map(({ code, href }) => (
              <option key={href} value={href}>
                {code}
              </option>
            ))}
          </Select>
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <Button
            href={`${routes.contact}?type=financing&model=${encodeURIComponent(model.code)}`}
            onClick={() => saveEnquiryNote("Financing assistance")}
            className="max-md:px-3.5! max-md:text-[13px]!"
          >
            Financing enquiry
          </Button>
          <TextLink href={model.href}>Model details</TextLink>
        </div>
      </div>
      <div className="relative h-[220px] rounded-card bg-white md:h-[348px]">
        <Image
          key={model.image}
          src={model.image}
          alt={model.code}
          fill
          sizes="(min-width: 768px) 40vw, 92vw"
          className="animate-rise object-contain p-3 md:p-6"
        />
      </div>
    </div>
  );
}
