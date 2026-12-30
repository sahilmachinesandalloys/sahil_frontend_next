"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { Reveal } from "@/components/motion/reveal";
import { Collapse } from "@/components/ui/collapse";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import type { PickerFamily, PickerModel } from "@/types/catalogue";
import { BrochureButton } from "./brochure-button";
import { ModelPairSelects, useModelPair } from "./model-pair";

interface MachinePickerProps {
  /** Small line above the title, e.g. the industry. */
  eyebrow: string;
  title: string;
  families: PickerFamily[];
  /** Heading of the dark panel. The question of the chosen family is used when it is left out. */
  review?: string;
  /** Small line above that heading. */
  reviewLabel?: string;
  /** First point in the panel, before two points of the family. */
  firstPoint?: string;
  /** Text of the orange button. */
  action?: string;
  /** Text of the link to `detailsHref` of the family. */
  details?: string;
  /** Starts closed, with a button to show the details. */
  closed?: boolean;
  /** First lines of the enquiry, e.g. the parts and the industry. */
  subject: string[];
}

const link = "inline-flex min-h-9 items-center text-sm font-bold text-[#b3390a] hover:underline max-md:min-h-[38px]";

function PickedModel({ model, family, specs }: { model: PickerModel; family: string; specs: number }) {
  return (
    <article className="grid grid-cols-[98px_1fr] items-center gap-x-2.5 gap-y-1.5 rounded-card bg-white p-[13px] md:grid-cols-[minmax(0,302fr)_minmax(0,625fr)] md:gap-[18px] md:p-[18px]">
      <Link href={model.href} className="text-center text-[13px] leading-[1.3] text-[#425d70] hover:text-brand-dark">
        <span className="relative block h-[100px] md:h-[clamp(110px,8.35vw,147px)]">
          <Image
            src={model.photo}
            alt={`${model.code} ${model.title}`}
            fill
            sizes="(min-width: 768px) 18vw, 98px"
            className="object-contain"
          />
        </span>
        {model.photoNote === "Series reference" && model.photoNote}
      </Link>
      <div className="min-w-0 max-md:contents">
        <div className="min-w-0">
          <p className="text-[13px] leading-[1.3] text-[#425d70]">{family}</p>
          <h3 className="my-[5px] text-[19px] font-bold leading-[1.2] tracking-[-0.03em] text-[#092638] md:text-[22px] md:leading-[1.27]">
            <Link href={model.href} className="hover:text-brand-dark">
              {model.code} ↗
            </Link>
          </h3>
          <dl className="my-1.5 grid grid-cols-2 gap-x-[15px] gap-y-1.5 md:mt-[11px]">
            {model.specs.slice(0, specs).map((spec) => (
              <div key={spec.label} className="border-t border-[#d5e1e7] pt-[5px]">
                <dt className="text-xs leading-[1.34] text-[#42586b] md:text-[13px] md:leading-[1.34]">{spec.label}</dt>
                <dd className="mt-0.5 text-sm font-bold leading-[1.25] text-[#092638] md:text-[15px] md:leading-[1.25]">
                  {spec.review ? "Confirm with Engineering" : spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-wrap gap-x-[18px] max-md:col-span-2">
          <BrochureButton brochure={model.brochure} label={`${model.brochure.label} ↓`} className={link} />
          <Link href={model.href} className={link}>
            View model →
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Choose a family and a model, or put two models side by side. */
export function MachinePicker({
  eyebrow,
  title,
  families,
  review,
  reviewLabel = "Component review",
  firstPoint,
  action = "Ask Engineering",
  details = "Application details",
  closed,
  subject,
}: MachinePickerProps) {
  const pair = useModelPair(families);
  const [open, setOpen] = useState(!closed);
  const panelId = useId();
  const family = families.find((item) => item.id === pair.family.id)!;
  const first = family.models.find((model) => model.id === pair.first.id)!;
  const second = family.models.find((model) => model.id === pair.second?.id);
  const points = firstPoint ? [firstPoint, ...family.points.slice(0, 2)] : family.points;
  const message = [
    ...subject,
    `${first.code} / ${family.name}`,
    ...(second ? [`Compare with ${second.code}`] : []),
    family.question,
  ].join("\n");
  const footLink = "inline-flex min-h-[42px] items-center text-[15px] font-bold text-[#b3390a] hover:underline";

  return (
    <section
      className={cn(
        "border-b border-[#cedce3] bg-[#ecf2f5]",
        closed && families.length === 1 ? "py-[15px]" : "py-[21px]",
      )}
    >
      <div className="wrap">
        <Reveal
          className={cn(
            "grid items-center gap-x-3 gap-y-[9px]",
            closed ? "grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_auto]" : "lg:grid-cols-[1fr_auto]",
          )}
        >
          <div className={cn(closed && "lg:max-w-[354px]")}>
            <p className="text-[11px] font-bold uppercase leading-[1.35] tracking-[0.115em] text-[#ae3c10]">
              {eyebrow}
            </p>
            <AnimatedTitle
              text={title}
              className="mt-1 text-xl font-bold leading-[1.16] tracking-[-0.034em] text-[#0c293d] md:text-[clamp(1.25rem,1.6vw,1.75rem)]"
            />
          </div>
          {closed && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen(!open)}
              className="min-h-11 max-md:text-[13px] lg:order-last whitespace-nowrap rounded-sm bg-[#07253c] px-4 text-sm font-bold text-white transition-colors hover:bg-ink"
            >
              {open ? "Hide details −" : "Show details +"}
            </button>
          )}
          <div
            className={cn(
              "grid grid-cols-2 gap-[7px] lg:gap-3 [&_select]:min-h-11 [&_select]:text-[15px]",
              families.length > 1
                ? "lg:w-[min(56.8vw,1002px)] lg:grid-cols-[1.35fr_1fr_0.83fr]"
                : "lg:w-[min(29.9vw,527px)]",
              closed && "max-lg:col-span-2",
            )}
          >
            <ModelPairSelects pair={pair} onCompare={() => setOpen(true)} />
          </div>
        </Reveal>

        <Collapse open={open} id={panelId}>
          <div aria-live="polite" className="pt-4">
            {/* The key fades the cards in again after every change. */}
            <div
              key={`${first.id}-${second?.id}`}
              className={cn(
                "grid gap-3 motion-safe:animate-rise",
                second ? "lg:grid-cols-2" : "lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)]",
              )}
            >
              <PickedModel model={first} family={family.name} specs={second ? 3 : 4} />
              {second ? (
                <PickedModel model={second} family={family.name} specs={3} />
              ) : (
                <div className="flex flex-col justify-center rounded-card border-l-[3px] border-[#d6511b] bg-[#092d41] p-4 text-white md:px-[23px] md:py-[21px]">
                  <p className="text-[11px] font-bold uppercase leading-[1.35] tracking-[0.115em] text-[#ffab7c]">
                    {reviewLabel}
                  </p>
                  <h3 className="my-[7px] text-[17px] font-bold leading-[1.28] tracking-[-0.012em] md:my-3 md:text-[clamp(17px,1.3vw,23px)]">
                    {review ?? family.question}
                  </h3>
                  <ul className="list-disc pl-[18px] text-sm leading-[1.55] text-[#e2eff5] md:text-[15px] md:leading-[1.55]">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pt-3 md:gap-x-[18px]">
            <p className="mr-auto text-sm leading-normal text-[#375668]">
              Catalogue shortlist only. Confirm dimensions and options with Engineering.
            </p>
            <EnquiryButton
              variant="primary"
              kind="engineering"
              label={second ? "Discuss both models →" : `${action} →`}
              context={`${family.name} · ${first.code}`}
              message={message}
              className="min-h-11 px-5! max-md:px-3.5! max-md:text-[13px]!"
            />
            {second && (
              <Link href={`${routes.compare}?a=${first.id}&b=${second.id}`} className={footLink}>
                Full comparison →
              </Link>
            )}
            {family.detailsHref && (
              <Link href={family.detailsHref} className={footLink}>
                {details} →
              </Link>
            )}
          </div>
        </Collapse>
      </div>
    </section>
  );
}
