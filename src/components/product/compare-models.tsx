"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Collapse } from "@/components/ui/collapse";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { quoteFor } from "@/lib/routes";
import type { FamilyListing, MachineCardData } from "@/types/catalogue";
import { ModelPairSelects, useModelPair } from "./model-pair";
import { SpecGrid } from "./spec-grid";

function ComparedModel({ model }: { model: MachineCardData }) {
  return (
    <article className="flex flex-col gap-4 rounded-card border border-line bg-white p-4 sm:flex-row md:p-5">
      <Image
        src={model.photo}
        alt={`${model.code} ${model.title}`}
        width={220}
        height={200}
        className="h-40 w-full rounded-lg object-contain sm:w-44"
      />
      <div className="min-w-0 flex-1">
        <h3 className="mb-3 text-xl font-bold tracking-[-0.03em]">
          <Link href={model.href} className="hover:text-brand-dark">
            {model.code}
          </Link>
        </h3>
        <SpecGrid specs={model.specs} />
        <div className="mt-2 flex gap-5">
          <TextLink href={model.href}>View product</TextLink>
          <TextLink href={quoteFor(model.code)}>Request quotation</TextLink>
        </div>
      </div>
    </article>
  );
}

/** Puts two models of one family side by side. */
export function CompareModels({ families, title = "Compare models" }: { families: FamilyListing[]; title?: string }) {
  const pair = useModelPair(families);
  const { first, second } = pair;
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <section id="compare" className="border-b border-[#cedce3] bg-[#ecf2f5] py-[15px]">
      <div className="wrap">
        <Reveal className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-[9px] lg:grid-cols-[1fr_auto_auto]">
          <div>
            <p className="text-[11px] font-bold uppercase leading-[1.35] tracking-[0.115em] text-[#ae3c10]">
              Model guide
            </p>
            <AnimatedTitle
              text={title}
              className="mt-1 text-lg font-bold leading-[1.16] tracking-[-0.034em] text-[#0c293d] md:text-[clamp(1.25rem,1.6vw,1.75rem)]"
            />
          </div>
          <div
            className={cn(
              "order-3 col-span-2 grid grid-cols-2 gap-x-[7px] gap-y-[7px] lg:order-none lg:col-span-1 lg:gap-x-3 [&_select]:min-h-11 [&_select]:text-[15px]",
              families.length > 1
                ? "lg:w-[min(52.7vw,930px)] lg:grid-cols-[1.45fr_1.1fr_1fr]"
                : "lg:w-[min(30vw,527px)]",
            )}
          >
            <ModelPairSelects pair={pair} onCompare={() => setOpen(true)} />
          </div>
          <Button
            variant="navy"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen(!open)}
            className="min-h-11! px-3! text-sm! lg:px-4!"
          >
            {open ? "Hide details −" : "Show details +"}
          </Button>
        </Reveal>

        <Collapse open={open} id={panelId} aria-live="polite">
          {open && (
            <div className="grid gap-3 pt-4 lg:grid-cols-2">
              <ComparedModel model={first} />
              {second ? (
                <ComparedModel model={second} />
              ) : (
                pair.family.models.length > 1 && (
                  <p className="grid min-h-32 place-items-center rounded-card border border-dashed border-[#b5c4cc] p-5 text-center text-body">
                    Choose a second model under “Compare with” to see both side by side.
                  </p>
                )
              )}
            </div>
          )}
        </Collapse>
      </div>
    </section>
  );
}
