"use client";

import Link from "next/link";
import { useState } from "react";
import { BrochureButton } from "@/components/product/brochure-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import type { Brochure } from "@/data/product-media";
import { cn } from "@/lib/cn";
import type { DocumentFamily } from "@/lib/document-library";

/** Button for one PDF. */
function DocumentButton({ brochure, dark }: { brochure: Brochure; dark?: boolean }) {
  return (
    <BrochureButton
      brochure={brochure}
      className={cn(
        "flex min-h-[57px] w-full items-center gap-[18px] rounded-card px-2.5 py-2 text-left transition-colors md:min-h-[59px] md:px-4",
        dark ? "bg-[#0b3049] text-white hover:bg-[#12415f]" : "bg-[#f1f5f6] text-[#082b44] hover:bg-mist-deep",
      )}
      label={
        <>
          <Icon name="file" className="size-8 max-md:hidden" />
          <span>
            <strong className="block text-[15px] leading-[1.26] tracking-[-0.02em] md:text-base md:leading-[1.26]">
              {brochure.label}
            </strong>
            <span
              className={cn(
                "mt-[5px] block text-[10px] font-bold uppercase leading-[1.35] tracking-[0.05em]",
                dark && "text-[#fca97d]",
              )}
            >
              {brochure.pages} pages · PDF
            </span>
          </span>
        </>
      }
    />
  );
}

/** Choose a machine and open its brochure or the catalogue of its family. */
export function BrochureFinder({ title, families }: { title: string; families: DocumentFamily[] }) {
  const [id, setId] = useState(families[0].models[0].id);
  const family = families.find(({ models }) => models.some((model) => model.id === id))!;
  const model = family.models.find((model) => model.id === id)!;

  return (
    <section aria-label="PDF library" className="border-b border-[#ccdae1] py-4 md:py-[1.8vw]">
      <div className="wrap grid items-center gap-[13px] lg:grid-cols-[635fr_763fr] lg:gap-[42px]">
        <div>
          <Eyebrow line className="pt-[7px] leading-[1.35]! max-md:text-[10px]">
            PDF library
          </Eyebrow>
          <h2 className="mb-3 mt-1.5 text-[clamp(20px,1.89vw,2.2rem)] font-bold leading-[1.1] tracking-[-0.041em]">
            {title}
          </h2>
          <Select
            aria-label="Machine model"
            className="[&_select]:min-h-11"
            value={id}
            onChange={(event) => setId(event.target.value)}
          >
            {families.map(({ id, name, models }) =>
              models.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.code} · {name}
                </option>
              )),
            )}
          </Select>
        </div>
        <div aria-live="polite" className="grid grid-cols-2 gap-2.5">
          <DocumentButton key={id} brochure={model.brochure} dark />
          {family.catalogue ? (
            <DocumentButton key={family.id} brochure={family.catalogue} />
          ) : (
            <Link
              href={family.href}
              className="flex items-center rounded-card px-4 text-sm font-bold text-brand-dark hover:underline"
            >
              View family →
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
