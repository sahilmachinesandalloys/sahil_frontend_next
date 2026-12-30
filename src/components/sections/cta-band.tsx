import Image from "next/image";
import type { ReactNode } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { BrochureButton } from "@/components/product/brochure-button";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { Brochure } from "@/data/product-media";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

interface CtaBandProps {
  title?: string;
  eyebrow?: string;
  text?: string;
  /** Machine or range of the current page. The quotation form opens with it filled in. */
  context?: string;
  brochure?: Brochure;
  /** Catalogue of the whole family. */
  familyBrochure?: Brochure;
  /** Puts the buttons under the title. */
  stacked?: boolean;
  /** Replaces the first buttons. */
  actions?: ReactNode;
}

/** Closing enquiry band. Pass a title to suit the page. */
export function CtaBand({
  title = "Tell us about your workpiece.",
  eyebrow = "Sahil engineering",
  text,
  context,
  brochure,
  familyBrochure,
  stacked,
  actions,
}: CtaBandProps) {
  return (
    <section className="relative isolate border-b border-t-[3px] border-b-white/20 border-t-brand-bright bg-navy-deep py-8 text-white">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Parallax>
          <Image src="/images/home/plant.jpg" alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,#07263bf9,#113346d9_67%,#0b2436f0)]"
      />
      <div className={cn("wrap flex flex-wrap gap-x-4 gap-y-3", stacked ? "flex-col" : "items-center justify-between")}>
        <Reveal from="left">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <AnimatedTitle
            text={title}
            className="mt-3.5 text-title font-bold max-md:text-[clamp(1.25rem,6.3vw,29px)]!"
          />
          {text && <p className="mt-2 text-white/85">{text}</p>}
        </Reveal>
        <Reveal from="right" className="mt-3.5 flex flex-wrap items-center gap-3">
          {actions ?? (
            <>
              {context ? (
                <EnquiryButton variant="primary" label="Request quotation" context={context} />
              ) : (
                <Button href={routes.quote}>Request quotation</Button>
              )}
              {brochure ? (
                <>
                  <BrochureButton
                    brochure={brochure}
                    variant="ghost"
                    className="border-[#bdc5c8]! px-3.5! 2xl:px-[22px]!"
                    label={`${brochure.label} ↓`}
                  />
                  {familyBrochure ? (
                    <BrochureButton
                      brochure={familyBrochure}
                      variant="ghost"
                      className="border-transparent! px-2! text-[15px]!"
                      label={`${familyBrochure.label} ↓`}
                    />
                  ) : (
                    <Button href={routes.catalogues} variant="ghost" className="border-transparent! px-2! text-[15px]!">
                      Other brochures →
                    </Button>
                  )}
                </>
              ) : (
                <Button href={routes.catalogues} variant="ghost" icon="download">
                  Download catalogue
                </Button>
              )}
            </>
          )}
          <Button href={routes.care} variant="ghost" className="min-h-[45px]! px-3.5! text-[15px]! 2xl:px-5!">
            Service & spares →
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
