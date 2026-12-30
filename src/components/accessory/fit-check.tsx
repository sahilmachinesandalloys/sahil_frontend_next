"use client";

import Image from "next/image";
import { useState } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import type { ToolModel } from "@/types/catalogue";
import { HOST_FIELD } from "./check-fit-button";
import { themes, type Theme } from "./themes";

interface FitCheckProps {
  /** Accessory with its group, for the enquiry. */
  context: string;
  name: string;
  include: string;
  theme: Theme;
  models: Pick<ToolModel, "id" | "code" | "family" | "image">[];
}

/** Asks for the machine an accessory is meant for and opens the enquiry with it. */
export function FitCheck({ context, name, include, theme, models }: FitCheckProps) {
  const [typed, setTyped] = useState("");
  const [modelId, setModelId] = useState("");
  const model = models.find(({ id }) => id === modelId);
  const host = [model && `${model.code} / ${model.family}`, typed.trim()].filter(Boolean).join(", ");

  return (
    <section aria-label="Will it fit your machine?" className={cn("py-5 text-white", themes[theme].bar)}>
      <Reveal className="wrap grid gap-x-[6%] gap-y-[13px] md:grid-cols-2">
        <div>
          <Eyebrow tone={themes[theme].label} className="text-[11px] leading-[1.45]!">
            Compatibility check
          </Eyebrow>
          <h2 className="mt-2.5 text-[22px] font-bold leading-[1.15] tracking-[-0.038em] md:text-[clamp(22px,1.9vw,2.1rem)] md:leading-[1.15]">
            Will it fit your machine?
          </h2>
          <p className="mt-2 text-[15px] leading-[1.6] text-[#dae7ef]">{include}</p>
        </div>
        <div className="flex flex-wrap items-end gap-2.5 md:self-start md:pt-2">
          <label className="min-w-0 flex-1 text-sm font-semibold leading-[1.4] max-md:basis-full">
            Host machine and CNC control
            <input
              id={HOST_FIELD}
              maxLength={160}
              autoComplete="off"
              placeholder="Enter the model and control"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              className="mt-[15px] h-[49px] w-full rounded-sm bg-white px-3.5 text-base font-normal text-ink placeholder:text-body md:text-[15px]"
            />
          </label>
          <EnquiryButton
            kind="engineering"
            variant="primary"
            className="max-md:w-full md:px-5!"
            label={
              <>
                Check compatibility
                <Icon name="arrowRight" className="size-[1.1rem]" />
              </>
            }
            context={context}
            message={[`Check ${name} for ${host || "my machine"}`, include].join("\n")}
          />
        </div>
        <div className="grid items-end gap-[15px] md:col-span-2 md:grid-cols-2">
          <label className="text-sm font-semibold leading-[1.3]">
            Select a host machine (optional)
            <Select
              value={modelId}
              onChange={(event) => setModelId(event.target.value)}
              className="mt-3 text-ink [&_select]:min-h-11 [&_select]:text-base [&_select]:font-semibold md:[&_select]:text-[15px]"
            >
              <option value="">Other machine or unknown</option>
              {models.map(({ id, code, family }) => (
                <option key={id} value={id}>
                  {code} · {family}
                </option>
              ))}
            </Select>
          </label>
          {model && (
            <p className="flex min-h-11 items-center gap-3 rounded-card bg-white px-3 text-sm font-semibold text-ink motion-safe:animate-rise">
              <Image src={model.image} alt="" width={80} height={60} className="h-11 w-14 object-contain" />
              {model.code} · {model.family}
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
