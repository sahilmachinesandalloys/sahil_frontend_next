"use client";

import Image from "next/image";
import { useState } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { TabButton } from "@/components/ui/tab-button";
import { textLinkClass } from "@/components/ui/text-link";

const texts = {
  model: {
    name: "3D Model",
    title: "Review the machine layout",
    text: "An interactive model for this variant is not available here. Tell us which view or clearance you need.",
    label: "Area of interest (optional)",
    placeholder: "Access, tooling or installation space",
    button: "Request a 3D model",
  },
  simulation: {
    name: "3D Simulation",
    title: "Discuss the working cycle",
    text: "A simulation for this variant is not available here. Tell us which operation you would like to see.",
    label: "Operation or movement (optional)",
    placeholder: "Workpiece and machining sequence",
    button: "Request a simulation",
  },
} as const;

interface MediaRequestProps {
  kind: keyof typeof texts;
  code: string;
  photo: string;
  context: string;
}

/** Shown in the 3D tabs of a machine that has no 3D model or simulation yet. */
export function MediaRequest({ kind, code, photo, context }: MediaRequestProps) {
  const [wish, setWish] = useState("");
  const { name, title, text, label, placeholder, button } = texts[kind];

  return (
    <div className="grid overflow-hidden rounded-card border border-[#cedde2] md:grid-cols-[0.515fr_1fr]">
      <figure className="flex flex-col items-center gap-2 bg-white p-4 md:justify-center">
        <Image
          src={photo}
          alt={`${code} catalogue reference`}
          width={457}
          height={260}
          className="h-44 w-full object-contain md:h-[260px]"
        />
        <figcaption className="text-[13px] text-body">Reference photo</figcaption>
      </figure>
      <div className="bg-[#eef4f7] px-4 py-5 md:px-[53px] md:py-9">
        <Eyebrow>
          {code} / {name}
        </Eyebrow>
        <h3 className="mt-2 text-[1.45rem] font-bold leading-[1.18] tracking-[-0.04em] md:text-[2rem] md:leading-[1.18]">
          {title}
        </h3>
        <p className="mt-2 max-w-[42.25rem] text-pretty leading-[1.61] text-body md:text-[17px]">{text}</p>
        <label className="mt-4 block text-sm font-bold leading-[1.55]">
          {label}
          <input
            type="text"
            maxLength={160}
            placeholder={placeholder}
            value={wish}
            onChange={(event) => setWish(event.target.value)}
            className="mt-2 block min-h-[46px] w-full rounded-[3px] border border-[#b5c4cc] bg-white px-3 text-base font-normal"
          />
        </label>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
          <EnquiryButton
            // A new key gives the form the latest text.
            key={wish}
            kind="engineering"
            variant="primary"
            label={
              <>
                {button} <Icon name="arrowRight" className="size-[1.1rem]" />
              </>
            }
            context={context}
            message={[
              `${code} / ${name} request`,
              wish.trim() || "Please confirm availability for this exact configuration.",
            ].join("\n")}
          />
          <TabButton tab="specifications" className={textLinkClass}>
            Back to specifications
          </TabButton>
        </div>
      </div>
    </div>
  );
}
