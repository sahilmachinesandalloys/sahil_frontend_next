import Image from "next/image";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { DialogButton } from "@/components/ui/dialog-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { TextLink } from "@/components/ui/text-link";
import type { Brochure } from "@/data/product-media";
import { cn } from "@/lib/cn";
import { titleName } from "@/lib/names";
import { routes } from "@/lib/routes";
import type { FamilyListing } from "@/types/catalogue";
import { themeOfDivision } from "./themes";
import { ModelSelect } from "./model-select";
import { PhotoButton } from "./photo-button";

interface FamilyHeroProps {
  family: FamilyListing;
  category: string;
  division: string;
  focus: { label: string; question: string };
  intro: string;
  factors: string[];
  /** Brochure of each model. */
  documents: { code: string; brochure: Brochure }[];
  /** Caption under the photo. */
  photoNote?: string;
}

/** Top of a family page: photo card on a slanted colour, introduction and a model list. */
export function FamilyHero({
  family,
  category,
  division,
  focus,
  intro,
  factors,
  documents,
  photoNote,
}: FamilyHeroProps) {
  const theme = themeOfDivision(family.divisionId);
  const { models } = family;
  const [first] = models;
  const modelWord = models.length === 1 ? "model" : "models";
  const documentRow = "flex items-center justify-between border-b border-line py-3 font-bold hover:text-brand-dark";

  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#f8fafa,#e8eff1)]">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 -z-10 w-[43%] bg-linear-125 max-md:hidden md:[clip-path:polygon(0_0,100%_0,67%_100%,0_100%)]",
          theme.photoRight ? "right-0 -scale-x-100" : "left-0",
          theme.slant,
        )}
      />
      <div className="wrap grid items-center gap-x-[3.5%] gap-y-[18px] py-[22px] md:grid-cols-2">
        <div
          className={cn(
            "overflow-hidden rounded-card border border-[#dadee0] bg-white max-md:mx-auto max-md:w-[63%] motion-safe:animate-rise",
            theme.photoRight && "md:order-last",
          )}
        >
          <div
            className={cn(
              "flex min-h-[38px] items-center justify-between gap-2 px-[11px] text-[10px] font-bold uppercase tracking-[0.085em] md:px-4 md:text-[11px] md:tracking-[0.12em] text-white",
              theme.bar,
            )}
          >
            {focus.label}
            <span className={theme.count}>
              {String(models.length).padStart(2, "0")} {modelWord}
            </span>
          </div>
          <PhotoButton
            src={first.photo}
            title={family.name}
            note={first.photoNote}
            ariaLabel={`Enlarge photo of ${family.name}`}
            className="group relative block aspect-square w-full md:aspect-auto md:h-[min(21vw,370px)] cursor-zoom-in focus-visible:-outline-offset-2"
          >
            <Image
              src={first.image}
              alt={family.name}
              fill
              preload
              sizes="(min-width: 768px) 45vw, 95vw"
              className="object-contain p-6"
            />
            <span className="absolute bottom-3.5 right-3.5 grid size-[2.4rem] place-items-center rounded-sm border border-line bg-white group-hover:border-brand group-hover:text-brand">
              <Icon name="zoom" />
            </span>
          </PhotoButton>
          <p className="mt-[9px] bg-[#f4f4f2] py-[13px] text-center text-sm leading-normal text-[#40535f]">
            {photoNote ?? first.caption ?? first.photoNote}
          </p>
        </div>

        <div>
          <Eyebrow line tone={theme.line} className="text-[13px]! tracking-[0.105em]! motion-safe:animate-rise">
            {category}
          </Eyebrow>
          <h1 className="mt-4 overflow-hidden pb-1.5 text-[clamp(1.75rem,3.02vw,3.33rem)] font-bold leading-[1.07] tracking-[-0.05em]">
            <span className="block max-w-[14em] origin-bottom-left text-balance motion-safe:animate-line-up">
              {titleName(family.name)}
            </span>
          </h1>
          <div className="[animation-delay:160ms] motion-safe:animate-rise">
            <p className="mt-[3px] text-[clamp(1rem,1.17vw,1.25rem)] leading-[1.62] text-[#3c505b]">{intro}</p>
            <p
              className={cn(
                "mt-[22px] text-balance text-[1.0625rem] font-bold leading-[1.55] tracking-[-0.02em]",
                theme.text,
              )}
            >
              {focus.question}
            </p>
            <ul className="my-3.5 flex flex-wrap gap-2">
              {factors.map((factor) => (
                <li
                  key={factor}
                  className="rounded-md border border-[#d8deda] bg-[#f7f8f6] px-[11px] py-1.5 text-sm leading-[1.4] text-body"
                >
                  {factor}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2.5">
              <EnquiryButton variant="primary" label="Request quotation" context={family.name} />
              <DialogButton
                variant="outline"
                icon="download"
                className="border-ink! bg-transparent!"
                label="Download catalogue"
                title={family.name}
                tone="navy"
                size="md"
              >
                <div className="p-5 md:p-7">
                  <p className="text-[0.69rem] font-bold uppercase tracking-[0.13em] text-brand-dark">
                    Technical library
                  </p>
                  <h3 className="mb-3 mt-1 text-2xl font-bold tracking-[-0.03em]">Catalogues & brochures</h3>
                  <p className="text-sm text-body">Brochures by model or series</p>
                  {documents.map(({ code, brochure }) => (
                    <a key={code} href={brochure.href} target="_blank" rel="noopener" className={documentRow}>
                      {code}
                      <span className="text-sm text-brand-dark">
                        {brochure.label.startsWith("Series") ? "Series" : "Brochure"} ↓
                      </span>
                    </a>
                  ))}
                  <TextLink href={routes.catalogues} className="mt-3">
                    All {division.toLowerCase()} documents →
                  </TextLink>
                </div>
              </DialogButton>
              <a
                href="#models"
                className="border-b border-ink px-2.5 py-1.5 text-[15px] font-bold leading-[1.25] hover:text-brand-dark"
              >
                {models.length} {modelWord} ↓
              </a>
            </div>
            <div className="mt-3.5 flex items-center gap-4">
              <TextLink href="#models" className="min-h-11">
                Explore models
              </TextLink>
              {models.length > 1 && (
                <TextLink
                  href="#compare-family"
                  className="relative min-h-11 pl-4 before:absolute before:left-0 before:h-4 before:w-px before:bg-line"
                >
                  Compare models
                </TextLink>
              )}
            </div>
            <ModelSelect accent={theme.text} models={models.map(({ id, code, href }) => ({ id, code, href }))} />
          </div>
        </div>
      </div>
    </section>
  );
}
