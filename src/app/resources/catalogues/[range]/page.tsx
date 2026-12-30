import type { Metadata } from "next";
import Link from "next/link";
import { BrochureFinder } from "@/components/catalogue/brochure-finder";
import { CatalogueCover } from "@/components/catalogue/catalogue-cover";
import { FamilyIndex } from "@/components/catalogue/family-index";
import { TechnicalLibrary } from "@/components/catalogue/technical-library";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { articleLabel, articleText, articleTitle } from "@/components/resources/article-layout";
import { ContinueExploring } from "@/components/resources/continue-exploring";
import { MachineCard } from "@/components/resources/machine-card";
import { ScrollButton } from "@/components/resources/scroll-button";
import { TextDownload } from "@/components/resources/text-download";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepNav } from "@/components/sections/step-nav";
import { Icon } from "@/components/ui/icon";
import { TextLink } from "@/components/ui/text-link";
import { divisions } from "@/data/products";
import { previewPdf } from "@/lib/brochures";
import { catalogue, catalogueRange, seriesOf, slugOf } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import { documentFamilies } from "@/lib/document-library";
import { routes } from "@/lib/routes";
import type { RelatedMachine } from "@/types/article";

type Props = { params: Promise<{ range: string }> };

const catalogues = { label: "Catalogues & Brochures", href: routes.catalogues };

/** Machine shown at the end of each range. */
const featured: Record<string, RelatedMachine> = {
  d0: { id: "m0-0-0-2-0" },
  d1: { id: "m1-0-0-2-0" },
  d2: { id: "m2-0-0-1-0" },
  d3: { id: "m3-0-0-4-0" },
  d4: { id: "m4-0-0-0-0", name: "SWL Series CNC Surface Wheel Lathes" },
  d5: { id: "m5-0-0-0-0", name: "AP Cast Iron Angle Plate" },
};

const machineType =
  "flex min-h-[42px] items-center justify-between gap-2.5 rounded-sm border border-[#c6d5dd] bg-white px-3.5 py-2 text-[13px] font-bold leading-[1.28] tracking-[-0.014em] text-ink transition-colors hover:border-brand hover:text-brand-dark";

/** Lines of the text file: category / family / machine — codes. */
const modelIndex = (divisionId: string) =>
  documentFamilies(divisionId).flatMap(({ id, name, category }) =>
    seriesOf(id).map((series) => `${category} / ${name} / ${series.name} — ${series.codes.join(", ")}`),
  );

export const generateStaticParams = () => divisions.map(({ href }) => ({ range: slugOf(href) }));

const find = async (params: Props["params"]) => {
  const { range } = await params;
  return divisions.find(({ href }) => slugOf(href) === range);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const division = await find(params);
  if (!division) return notBuiltMetadata;
  return {
    title: `${division.name} catalogue`,
    description: `Brochures and catalogues of ${division.count} ${division.name} models.`,
    alternates: { canonical: catalogueRange(division) },
  };
}

export default async function CatalogueRangePage({ params }: Props) {
  const division = await find(params);
  if (!division) return <NotBuilt path={["resources", "catalogues", (await params).range]} />;

  const { id, name, href, count } = division;
  const families = documentFamilies(id);
  const machineTypes = catalogue.categories
    .filter(({ divisionId }) => divisionId === id)
    .map((category) => (
      <Link key={category.id} href={category.href} className={machineType}>
        {category.name} <Icon name="arrowRight" />
      </Link>
    ));

  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Media Centre", href: routes.mediaCentre }, catalogues]}
        current={{ label: name, href: catalogueRange(division) }}
      />
      <PageHero
        eyebrow="Model index"
        title={[name]}
        text="Select a model for its brochure. A series brochure covers several sizes. Use the family catalogue to compare the range."
        tone="warm"
        photo="half"
        stretch
        actions={
          <>
            <ScrollButton section="range" down>
              Choose a document
            </ScrollButton>
            <div className="mt-3 flex w-full flex-wrap gap-1.5 max-md:hidden">{machineTypes}</div>
            <details className="group w-full md:hidden">
              <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-4 text-sm font-semibold text-[#18384b] [&::-webkit-details-marker]:hidden">
                Browse machine types
                <Icon name="plus" className="size-4 text-brand transition-transform group-open:rotate-45" />
              </summary>
              <div className="mt-2 grid gap-1.5">{machineTypes}</div>
            </details>
          </>
        }
      >
        <div className="flex h-full min-h-[clamp(260px,18.5vw,326px)] items-center justify-center overflow-hidden rounded-card bg-[linear-gradient(124deg,#10344a_53%,#b73b0f_53%)] p-7 max-md:hidden">
          <CatalogueCover
            title={name}
            label="Suraj / Machine tools"
            image={division.photo}
            href={href}
            className="h-[clamp(200px,14.4vw,254px)] w-1/2 rotate-[5deg]"
          />
        </div>
      </PageHero>

      <BrochureFinder title={`${count} models · choose a document`} families={families} />
      <StepNav
        warm
        items={[
          { label: "Inside this range", section: "range" },
          { label: "More resources", section: "more" },
        ]}
      />

      <section id="range" className="section-y">
        <div className="wrap">
          <TechnicalLibrary families={families} />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#d7dbdb] pb-[22px]">
            <a
              href={previewPdf(division)}
              download
              className="inline-flex min-h-12 items-center gap-2.5 rounded-sm border border-charcoal px-[22px] text-[14.4px] font-bold tracking-[-0.012em] text-charcoal transition-colors hover:border-brand hover:text-brand-dark md:text-[15.4px]"
            >
              <Icon name="download" className="size-[18px]" /> Download catalogue PDF
            </a>
            <TextLink href={routes.catalogues}>All catalogues</TextLink>
          </div>

          <h2 className={cn(articleTitle, "mb-[0.5em] mt-[1.45em]")}>Family index</h2>
          <p className={cn(articleText, "mb-[1.25em]")}>
            Browse each family below. Use the PDF for the range and the text index for model names. Request the latest
            technical catalogue for configuration details.
          </p>
          <TextDownload label="Download model index · TXT" title={name} lines={modelIndex(id)} />
          <FamilyIndex families={families} />

          <aside className="mt-7 border-t-[3px] border-brand-dark pt-4 md:mt-0">
            <div className="mb-3.5 mt-6 grid gap-[22px] md:grid-cols-2">
              <p className={articleLabel}>Explore a model</p>
              <MachineCard machine={featured[id]} />
            </div>
            <TopicButton topic={`${name} catalogue`} className="w-full justify-start! px-[21px]!">
              Request catalogue
            </TopicButton>
          </aside>
        </div>
      </section>

      <div id="more">
        <ContinueExploring
          title="More resources"
          back={catalogues}
          links={[
            { label: name, href },
            { label: "All catalogues", href: routes.catalogues },
            { label: "Plan a demonstration", href: routes.demonstration },
          ]}
        />
      </div>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
