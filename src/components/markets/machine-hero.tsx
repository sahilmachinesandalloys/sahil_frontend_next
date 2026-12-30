"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import { RouteStrip } from "./route-strip";

interface MachineHeroProps {
  eyebrow: string;
  title: string;
  text: string;
  models: { id: string; code: string; href: string; photo: string }[];
  /** Typical part and the question to ask about it. */
  focus: { label: string; question: string };
  /** Shows the route to this country above the machine, in place of the number of models. */
  country?: string;
  /** Enquiry button, with a city field when there is a country. */
  children: ReactNode;
}

/** Banner of a machine family. Choosing a model changes the photo and the link. */
export function MachineHero({ eyebrow, title, text, models, focus, country, children }: MachineHeroProps) {
  const [id, setId] = useState(models[0].id);
  const model = models.find((item) => item.id === id)!;
  const label = "text-[11px] font-bold uppercase leading-[1.45] tracking-[0.12em] text-[#b73b0f]";

  return (
    <PageHero
      eyebrow={eyebrow}
      title={[title]}
      text={text}
      tone="warm"
      photo={country ? "half" : "wide"}
      actions={
        <>
          {children}
          <div className="mt-0.5 grid w-full max-w-[470px] grid-cols-[1.76fr_1fr] gap-x-2 gap-y-1.5 md:grid-cols-[2fr_1fr]">
            <p className={cn(label, "col-span-2")}>Review a model</p>
            <Select
              aria-label="Model to review"
              value={id}
              onChange={(event) => setId(event.target.value)}
              className="font-semibold [&_select]:min-h-[47px]"
            >
              {models.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.code}
                </option>
              ))}
            </Select>
            <Button href={model.href} iconAfter="arrowRight" className="px-4! max-md:px-2.5! max-md:text-[13px]!">
              View model
            </Button>
          </div>
        </>
      }
    >
      <div className="relative overflow-hidden rounded-card bg-white">
        {country ? (
          <RouteStrip country={country} className="mb-5 bg-[#10344a] px-5 py-2.5 [&_svg]:text-[#ff8956]" />
        ) : (
          <p className="absolute right-0 top-0 z-10 rounded-bl-card border-l-[5px] border-[#ff8956] bg-[#10344a] px-[15px] py-3 text-white">
            <span className="mb-1 block text-[10.5px] font-bold uppercase leading-[1.45] tracking-[0.12em] text-[#ff8956]">
              {focus.label}
            </span>
            <strong className="block text-[19px] leading-[1.14] tracking-[-0.038em] md:text-[clamp(19px,1.8vw,31.75px)]">
              {String(models.length).padStart(2, "0")} {models.length === 1 ? "model" : "models"}
            </strong>
          </p>
        )}
        <div className={cn("relative h-[165px] md:h-[clamp(230px,18vw,318px)]", !country && "mt-[42px]")}>
          <AnimatePresence initial={false}>
            <m.div
              key={model.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={model.photo}
                alt={`${model.code} · Catalogue reference`}
                fill
                preload
                sizes="(min-width: 768px) 45vw, 92vw"
                className="object-contain"
              />
            </m.div>
          </AnimatePresence>
        </div>
        <p className="px-1.5 pb-1 pt-2 text-center text-[12.5px] leading-[1.35] text-[#455e70]">
          {model.code} · Family reference
        </p>
        <div className="mx-[17px] mb-4 mt-3 border-l-[3px] border-[#b73b0f] py-1 pl-4 md:mx-[25px] md:mb-[23px] md:mt-[18px]">
          <p className={label}>{focus.label}</p>
          <strong className="mt-[5px] block text-[15px] leading-[1.3] tracking-[-0.02em] md:text-[17px] md:leading-[1.3]">
            {focus.question}
          </strong>
        </div>
      </div>
    </PageHero>
  );
}
