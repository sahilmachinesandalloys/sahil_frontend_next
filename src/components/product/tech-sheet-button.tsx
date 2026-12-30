"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Button } from "@/components/ui/button";
import { DialogButton } from "@/components/ui/dialog-button";
import { Notice } from "@/components/ui/notice";
import type { MachineCardData } from "@/types/catalogue";

interface TechSheetButtonProps {
  model: MachineCardData;
  familyName: string;
  focus: { label: string; question: string };
  className?: string;
  children: ReactNode;
}

/** One-page technical summary that can be printed or saved as a PDF. */
export function TechSheetButton({ model, familyName, focus, className, children }: TechSheetButtonProps) {
  const pending = model.specs.filter((spec) => spec.review);

  return (
    <DialogButton
      title="Technical summary"
      eyebrow="SURAJ / Sahil Machines"
      tone="plain"
      size="sheet"
      label={children}
      className={className}
    >
      <div data-print className="px-5 pb-6 pt-3.5 text-[#102738] md:px-[30px]">
        <div className="flex items-center justify-between gap-4 rounded-card bg-[#edf3f6] px-4 py-[18px] sm:px-5">
          <div>
            <p className="text-xs font-bold uppercase leading-normal tracking-[0.104em] text-brand-dark">
              Technical summary
            </p>
            <h3 className="my-[5px] text-[1.75rem] sm:text-[2.7rem] font-bold leading-[1.08] tracking-[-0.05em]">
              {model.code}
            </h3>
            <p className="text-[15px] leading-[1.61] text-[#344c5c]">{familyName}</p>
            <p className="mt-[5px] text-[13px] text-body">
              {model.code} · {model.photoNote}
            </p>
          </div>
          <Image
            src={model.photo}
            alt=""
            width={240}
            height={180}
            className="h-auto w-[88px] rounded-lg bg-white object-contain sm:w-[229px]"
          />
        </div>
        <dl className="mt-3.5 grid gap-x-[18px] sm:grid-cols-2">
          {model.specs.map((spec) => (
            <div key={spec.label} className="flex justify-between gap-2.5 border-b border-line py-2.5 text-sm">
              <dt className="text-body">{spec.label}</dt>
              <dd className={spec.review ? "text-right font-bold text-[#814705]" : "text-right font-bold"}>
                {spec.review ? "Confirm with Engineering" : spec.value}
              </dd>
            </div>
          ))}
        </dl>
        <h4 className="mt-5 font-bold tracking-[-0.012em]">{focus.label}</h4>
        <p className="mb-[5px] mt-1 text-[15px] leading-[1.61] text-[#344c5c]">{focus.question}</p>
        <Notice className="max-w-[39.75rem] border-l-[3px]! border-[#bd6515]! bg-[#fff6df]! px-4! py-3.5! text-sm! leading-[1.61] text-[#613804]!">
          {pending.length > 0 && (
            <strong>Confirm before purchase — {pending.map((spec) => spec.label).join(", ")}. </strong>
          )}
          For preliminary comparison only. Confirm the configuration, combined limits and acceptance criteria in a
          signed offer.
        </Notice>
        <p className="mt-1.5 text-[13px] text-body">Sahil Machines / Batala, India / www.sahilcnc.com</p>
        <div data-screen className="border-t border-[#dce4e8] pt-3 flex flex-wrap items-center justify-between gap-4">
          <EnquiryButton
            kind="engineering"
            label="Ask an engineer"
            className="text-[0.95rem] font-bold text-brand-dark hover:underline"
            context={`${familyName} · ${model.code}`}
          />
          <Button icon="print" onClick={() => window.print()}>
            Print / Save PDF
          </Button>
        </div>
      </div>
    </DialogButton>
  );
}
