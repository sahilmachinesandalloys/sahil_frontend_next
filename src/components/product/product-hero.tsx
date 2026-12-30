import Link from "next/link";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon, type IconName } from "@/components/ui/icon";
import { TabButton } from "@/components/ui/tab-button";
import type { ShopFloorPhoto } from "@/data/home";
import type { Brochure, ProductMedia } from "@/data/product-media";
import { cn } from "@/lib/cn";
import { sentenceCase, titleName } from "@/lib/names";
import { highlightsOf } from "@/lib/specs";
import { routes } from "@/lib/routes";
import type { MachineCardData, Spec } from "@/types/catalogue";
import { BrochureButton } from "./brochure-button";
import { CompareButton } from "./compare-button";
import { ConfigureButton } from "./configure-button";
import { DocumentsButton } from "./documents-button";
import { DocumentsRow } from "./documents-row";
import { FilmButton } from "./film-button";
import { FinderButton } from "./finder-button";
import { HeroPhoto } from "./hero-photo";
import { PhotoButton } from "./photo-button";
import { SaveButton } from "./save-button";
import { ShopFloorButton } from "./shop-floor-button";
import { ShortlistButton } from "./shortlist-button";
import { TechSheetButton } from "./tech-sheet-button";
import { themeOfDivision } from "./themes";

interface ProductHeroProps {
  model: MachineCardData;
  family: { id: string; name: string; href: string; factors: string[] };
  category: { name: string; href: string };
  division: string;
  focus: { label: string; question: string };
  intro: string;
  /** All models of the family, for the previous and next arrows. */
  siblings: { id: string; code: string; href: string }[];
  media: ProductMedia;
  /** Catalogue of the whole family. */
  familyBrochure?: Brochure;
  /** Table drives to choose from in the machine brief. */
  drives?: string[];
  /** Shows the drilling film instead of a request for a demonstration. */
  film?: boolean;
  /** Shop-floor photos and the one to open first. */
  shopFloor?: { photos: ShopFloorPhoto[]; start: number };
}

const link = "flex min-h-9 items-center gap-2 text-sm font-bold tracking-[-0.015em] hover:underline";
const secondary = "flex-1 px-3! text-sm! md:min-h-[47px]!";
const tile =
  "flex min-h-[62px] w-full items-center justify-center gap-2.5 px-1.5 text-left text-sm font-bold tracking-[-0.012em] transition hover:bg-white hover:shadow-[inset_0_-3px_0_var(--color-brand)] focus-visible:-outline-offset-2 max-sm:min-h-[78px] max-sm:flex-col max-sm:gap-1.5 max-sm:text-center max-sm:text-[13px]";
const rust = "text-[#ad360d]";
// Row above the photo: icons only where there is room for them.
const action = "text-[12.5px] sm:text-[13px] lg:text-sm max-lg:[&_svg]:hidden";

function TileLabel({ icon, title, note, ready }: { icon: IconName; title: string; note: string; ready?: boolean }) {
  return (
    <>
      <Icon name={icon} className={cn("size-[18px] lg:size-[22px]", rust)} />
      <span className="leading-4 sm:leading-[18px]">
        {title}
        <span
          className={cn(
            "mt-[3px] block text-[11px] leading-[13px] tracking-normal sm:mt-0.5 sm:text-xs sm:leading-[18px]",
            ready ? "font-semibold text-[#006349]" : "font-normal text-[#435969]",
          )}
        >
          {note}
        </span>
      </span>
    </>
  );
}

function KeyFacts({ confirmed, pending, className }: { confirmed: Spec[]; pending: string; className: string }) {
  return (
    <div
      className={cn(
        "divide-y divide-[#ccd9df] overflow-hidden rounded-card border border-[#ccd9df] bg-[#f6f9fa]",
        className,
      )}
    >
      {confirmed.length > 0 && (
        <dl className={cn("grid", confirmed.length > 1 && "grid-cols-2 gap-px bg-[#ccd9df] *:bg-[#f6f9fa]")}>
          {confirmed.map((spec) => (
            <div key={spec.label} className="px-3.5 py-[13px]">
              <dt className="text-sm leading-[1.4] text-[#435969]">{sentenceCase(spec.label)}</dt>
              <dd className="mt-[11px] text-[clamp(1rem,1.47vw,23px)] font-bold leading-[1.25] tracking-[-0.025em] text-[#102738]">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {pending && (
        <dl className="px-3.5 py-[13px] text-sm leading-[1.4] text-[#602b07]">
          <dt>Confirm with Engineering</dt>
          <dd className="mt-[11px] font-bold tracking-[-0.025em]">{pending}</dd>
        </dl>
      )}
    </div>
  );
}

/** Top of a product page: photo and media beside the key facts and actions. The division sets the side of the photo. */
export function ProductHero({
  model,
  family,
  category,
  division,
  focus,
  intro,
  siblings,
  media,
  familyBrochure,
  drives,
  film,
  shopFloor,
}: ProductHeroProps) {
  const theme = themeOfDivision(model.divisionId);
  const photoNote = media.photoNote ?? model.photoNote;
  const highlights = highlightsOf(model.specs);
  const textSide = theme.photoRight ? "md:col-start-1" : "md:col-start-2";
  const { code } = model;
  const context = `${family.name} · ${code}`;
  const position = siblings.findIndex((item) => item.id === model.id);
  const previous = siblings[(position - 1 + siblings.length) % siblings.length];
  const next = siblings[(position + 1) % siblings.length];
  const several = siblings.length > 1;
  /** The next size up; for the largest one, the size below it. */
  const neighbour = siblings[position + 1] ?? previous;
  const casting = model.divisionId === "d5";
  const headline = model.specs.slice(0, 4);
  const confirmed = headline.filter((spec) => !spec.review);
  const pending = headline.filter((spec) => spec.review);
  const allPending = model.specs.filter((spec) => spec.review);
  const list = (specs: typeof headline) => specs.map((spec) => sentenceCase(spec.label)).join(" · ");
  const count = (n: number) => String(n).padStart(2, "0");
  const arrow =
    "grid size-[39px] sm:size-[35px] place-items-center border border-white/50 hover:bg-white hover:text-ink";
  const photo = {
    src: model.photo,
    title: `${code} / ${family.name}`,
    note: `${photoNote} · confirm the selected size`,
  };

  return (
    <section
      id="overview"
      className={cn(
        "border-t border-line max-md:bg-mist max-md:bg-none",
        theme.photoRight
          ? "bg-[linear-gradient(105deg,#e3edf1,#f4f7f8_47%,#fff_47.1%)]"
          : "bg-[linear-gradient(105deg,#e3ebef,#eef4f6_41.9%,#fff_42%)]",
      )}
    >
      <div className="wrap py-[1.4rem]">
        <div
          className={cn(
            "grid grid-cols-[minmax(0,1fr)] gap-x-[4vw] md:grid-rows-[auto_1fr]",
            theme.photoRight ? "md:grid-cols-2" : "md:grid-cols-[1.09fr_1fr]",
          )}
        >
          <div className={textSide}>
            <Eyebrow line tone={theme.line} className="text-[clamp(0.66rem,0.84vw,0.875rem)] motion-safe:animate-rise">
              SURAJ machine tools <span aria-hidden="true">·</span> Made in India
            </Eyebrow>
            <h1 className="mt-2.5 overflow-hidden pb-1 text-[clamp(1.94rem,3.55vw,3.875rem)] font-bold leading-[1.05] tracking-[-0.05em]">
              <span className="block origin-bottom-left motion-safe:animate-line-up">{code}</span>
            </h1>
            <p className="text-[clamp(1.1rem,1.44vw,1.5rem)] font-bold leading-snug tracking-[-0.025em] text-[#435969]">
              {titleName(model.title)}
            </p>
            {/* On phones the key facts come before the photo. */}
            <KeyFacts confirmed={confirmed} pending={list(pending)} className="mt-3 md:hidden" />
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 md:hidden">
              <EnquiryButton variant="primary" label="Request quotation" context={context} />
              <TabButton tab="documents" className={cn(link, "text-brand-dark")}>
                Documents ↓
              </TabButton>
            </div>
          </div>

          <div
            className={cn(
              "self-start overflow-hidden rounded-card bg-white shadow-card motion-safe:animate-rise max-md:my-5 md:row-span-2 md:row-start-1",
              theme.photoRight ? "md:col-start-2" : "md:col-start-1",
            )}
          >
            <div className="flex min-h-[47px] items-center justify-between gap-3 px-[11px] sm:px-6">
              <SaveButton id={model.id} code={code} className={action} />
              <FinderButton
                familyId={family.id}
                picked={[model.id]}
                className={cn("flex min-h-10 items-center gap-2 font-semibold text-[#a43210] hover:underline", action)}
              >
                <Icon name="compare" className="size-[19px]" /> Compare models
              </FinderButton>
              <ShortlistButton className={action} />
            </div>
            <div className="flex min-h-[47px] items-center gap-3 border-l-4 sm:min-h-[45px] border-brand bg-navy pl-4 pr-[5px] text-white sm:pr-2">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] sm:text-[11px] sm:tracking-[0.12em]">
                {focus.label}
              </span>
              {!several && (
                <span className={cn("ml-auto pr-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#fff0df]")}>
                  Suraj
                </span>
              )}
              {several && (
                <span
                  className={cn(
                    "ml-auto text-[10.5px] font-bold tracking-[0.08em] sm:text-[11px] sm:tracking-[0.12em]",
                    theme.count,
                  )}
                >
                  {count(position + 1)} / {count(siblings.length)}
                </span>
              )}
              {several && (
                <DocumentsButton
                  code={code}
                  family={family}
                  division={division}
                  brochure={media.brochure}
                  className={cn(
                    "mr-1 min-h-8 border-l border-white/30 px-2.5 text-xs font-bold hover:text-brand-soft max-sm:hidden",
                  )}
                />
              )}
              {several && (
                <span className="flex gap-[3px]">
                  <Link href={previous.href} aria-label={`Previous model: ${previous.code}`} className={arrow}>
                    <Icon name="arrowLeft" className="size-[18px] stroke-[2.8]" />
                  </Link>
                  <Link href={next.href} aria-label={`Next model: ${next.code}`} className={arrow}>
                    <Icon name="arrowRight" className="size-[18px] stroke-[2.8]" />
                  </Link>
                </span>
              )}
            </div>
            <div className="flex divide-x divide-[#cbd8de] border-b border-[#cbd8de] bg-[#f4f8f9] *:flex-1">
              <TabButton tab="model-3d" className={tile}>
                {media.model3d ? (
                  <TileLabel icon="cube" title="3D Model" note="Rotate & zoom" ready />
                ) : (
                  <TileLabel icon="cube" title="3D Model" note="On request" />
                )}
              </TabButton>
              <TabButton tab="simulation" className={tile}>
                {media.simulation ? (
                  <TileLabel icon="film" title="3D Simulation" note={`Play · ${media.simulation.seconds} sec`} ready />
                ) : (
                  <TileLabel icon="film" title="3D Simulation" note="On request" />
                )}
              </TabButton>
              <TechSheetButton model={model} familyName={titleName(family.name)} focus={focus} className={tile}>
                <TileLabel icon="file" title="Tech sheet" note="Print / PDF" />
              </TechSheetButton>
            </div>
            {media.heroNote && (
              <p className="border-l-[3px] border-brand bg-[#fff4e8] px-3.5 py-[9.5px] text-sm leading-[21px] font-semibold text-[#613014]">
                {media.heroNote}
              </p>
            )}
            <HeroPhoto code={code} photo={photo} alt={`${code} ${model.title}`} note={photoNote} views={media.views}>
              <PhotoButton {...photo} className={cn("min-h-[38px] font-bold hover:underline", rust)}>
                Inspect photo
              </PhotoButton>
              {film ? (
                <FilmButton
                  context={context}
                  code={code}
                  className={cn("flex min-h-[38px] items-center gap-1.5 font-bold hover:underline", rust)}
                />
              ) : (
                <EnquiryButton
                  kind="engineering"
                  label="Request demo"
                  className={cn("min-h-[38px] font-bold hover:underline", rust)}
                  context={context}
                  message={`Please arrange a demonstration for ${code}.\nWorkpiece and material: \nOperation to demonstrate: `}
                />
              )}
            </HeroPhoto>
            {highlights.length > 0 && (
              <dl className="flex divide-x divide-white/30 bg-[#0a293f] py-[18px] text-center text-white">
                {highlights.map((spec) => (
                  <div key={spec.label} className="flex flex-1 flex-col justify-center gap-1 px-2 md:min-h-[71px]">
                    <dt className="text-xs leading-[1.4] text-[#d1e3ed] md:text-[13px]">{spec.label}</dt>
                    <dd className="text-sm font-bold leading-[1.3] tracking-[-0.01em] md:text-[17px]">
                      {spec.review ? "To confirm" : spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {shopFloor && <ShopFloorButton {...shopFloor} />}
          </div>

          <div className={cn("[animation-delay:120ms] motion-safe:animate-rise", textSide)}>
            <p className="mt-2 text-pretty text-[clamp(1rem,1.17vw,1.25rem)] leading-[1.63] text-[#3c505b]">{intro}</p>
            <div className="mt-2.5 flex min-h-[61px] items-center justify-between border-t border-[#cedae0]">
              <h2 className="font-bold tracking-[-0.012em] max-md:sr-only">Key specifications</h2>
              <TabButton
                tab="specifications"
                className={cn(link, "text-brand-dark text-[0.85rem] tracking-[-0.015em]")}
              >
                Full specifications <Icon name="chevronDown" className="size-[17px]" />
              </TabButton>
            </div>
            <KeyFacts confirmed={confirmed} pending={list(pending)} className="max-md:hidden" />

            {media.standardRange && (
              <p className="mt-3 border-l-[3px] border-brand bg-[#f5f5f3] px-3 py-2 text-sm leading-[1.45] text-[#596166]">
                <strong className="block text-ink">Standard range</strong>
                {media.standardRange} Engineering checks the combined capacity for your setup. Other configurations are
                customised.
              </p>
            )}
            <div className="mt-[18px] flex flex-wrap items-stretch gap-2 max-sm:flex-col">
              <EnquiryButton variant="primary" label="Request quotation" context={context} />
              {media.brochure && (
                <BrochureButton
                  brochure={media.brochure}
                  label={`${media.brochure.label} ↓`}
                  variant="outline"
                  className={cn(secondary, "border-charcoal!")}
                />
              )}
              {familyBrochure ? (
                <BrochureButton
                  brochure={familyBrochure}
                  label={`${familyBrochure.label} ↓`}
                  variant="outline"
                  className={cn(secondary, "border-[#a4b5be]! text-[#17384c]!")}
                />
              ) : (
                <Button
                  href={routes.catalogues}
                  variant="outline"
                  className={cn(secondary, "border-[#a4b5be]! text-[#17384c]!")}
                >
                  {media.brochure ? "Other brochures" : "Brochures"} →
                </Button>
              )}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-[1.15rem]">
              <EnquiryButton
                kind="engineering"
                className={cn(link, "text-brand-dark")}
                context={context}
                label={
                  <>
                    <Icon name="chat" className="size-[1.05rem]" /> Ask an engineer
                  </>
                }
              />
              <ConfigureButton
                code={code}
                factors={family.factors}
                drives={drives}
                className={cn(link, "text-brand-dark")}
                label={
                  <>
                    <Icon name="tune" className="size-[1.05rem]" />{" "}
                    {casting ? "Configure product" : "Configure machine"}
                  </>
                }
              />
              <TabButton
                tab="specifications"
                focus="find-specification"
                className={cn(link, "text-brand-dark underline underline-offset-4")}
              >
                Find a specification
              </TabButton>
            </div>
            {several ? (
              <CompareButton
                familyId={family.id}
                ids={[model.id, neighbour.id]}
                className={cn(link, theme.text)}
                label={
                  <>
                    Compare with {neighbour.code} <Icon name="arrowRight" className="size-[21px]" />
                  </>
                }
              />
            ) : (
              <Link href={category.href} className={cn(link, theme.text)}>
                View {category.name} <Icon name="arrowRight" className="size-[21px]" />
              </Link>
            )}
            {allPending.length > 0 && (
              <details className="group text-sm text-[#674114]">
                <summary className="flex min-h-9 list-none items-center gap-5 font-semibold [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="w-3 text-center text-base">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                  Confirm {allPending.length} {allPending.length === 1 ? "specification" : "specifications"} with
                  Engineering
                </summary>
                <p className="mt-1 text-base text-[#3c505b]">{media.confirm?.join(" · ") ?? list(allPending)}</p>
                <p className="mt-1 text-base text-[#3c505b]">
                  Confirm the selected configuration and tooling with Engineering before purchase.
                </p>
              </details>
            )}
          </div>
        </div>

        <DocumentsRow code={code} context={context} casting={casting} />
      </div>
    </section>
  );
}
