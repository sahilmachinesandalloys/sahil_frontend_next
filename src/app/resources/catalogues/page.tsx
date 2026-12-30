import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrochureFinder } from "@/components/catalogue/brochure-finder";
import { CatalogueCover } from "@/components/catalogue/catalogue-cover";
import { CatalogueSearch } from "@/components/catalogue/catalogue-search";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ScrollButton } from "@/components/resources/scroll-button";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { divisions } from "@/data/products";
import { previewPdf } from "@/lib/brochures";
import { catalogueRange } from "@/lib/catalogue";
import { documentFamilies, documentGroups } from "@/lib/document-library";
import { routes } from "@/lib/routes";

const summary =
  "Find a division, family or individual machine. Download an English preview PDF or open the product to check its specifications.";

const covers = ["-rotate-6", "-rotate-6", "rotate-[5deg] translate-y-2"];
const cardLink =
  "flex min-h-11 items-center gap-2.5 text-[14.4px] font-bold tracking-[-0.015em] text-brand-dark hover:underline md:text-[15.4px]";

export const metadata: Metadata = {
  title: "Catalogues & Brochures",
  description: summary,
  alternates: { canonical: routes.catalogues },
};

export default function CataloguesPage() {
  const families = documentFamilies();

  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Media Centre", href: routes.mediaCentre }]}
        current={{ label: "Catalogues & Brochures", href: routes.catalogues }}
      />
      <PageHero
        eyebrow="Media Centre / Downloads"
        title={["Catalogues & Brochures"]}
        text={summary}
        tone="warm"
        photo="half"
        actions={<ScrollButton section="library">Browse catalogues</ScrollButton>}
      >
        <div className="flex h-[194px] items-center justify-center overflow-hidden px-[7px] py-3.5 md:h-[clamp(250px,21.4vw,378px)] md:p-5">
          {divisions.slice(0, 3).map((division, i) => (
            <CatalogueCover
              key={division.id}
              title={division.name}
              image={division.photo}
              href={catalogueRange(division)}
              className={`h-full min-w-0 flex-1 ${covers[i]} ${i > 0 ? "-ml-[17px] md:-ml-[2vw]" : ""}`}
            />
          ))}
        </div>
      </PageHero>

      <BrochureFinder title="What do you need to download?" families={families} />

      <nav aria-label="Catalogue ranges" className="wrap my-5 flex flex-wrap gap-x-4 gap-y-1.5">
        {divisions.map((division) => (
          <Link
            key={division.id}
            href={catalogueRange(division)}
            className="flex min-h-[42px] items-center text-[15px] font-bold leading-[1.25] text-[#b3390a] hover:underline"
          >
            {division.name} →
          </Link>
        ))}
      </nav>

      <section id="library" className="section-y">
        <div className="wrap">
          <SectionHeading title="Find a catalogue" bar className="mb-4" />
          <CatalogueSearch groups={documentGroups()} families={families}>
            <RevealGroup className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {divisions.map((division) => (
                <RevealItem
                  key={division.id}
                  className="flex flex-col rounded-card border border-[#d7dbdb] bg-white px-[22px] py-[18px] transition hover:-translate-y-0.5 hover:shadow-card"
                >
                  <Image
                    src={division.photo}
                    alt=""
                    width={421}
                    height={190}
                    className="mb-5 h-[190px] w-full object-contain"
                  />
                  <h3 className="mb-3 text-[21.3px] font-bold leading-[1.22] tracking-[-0.027em]">{division.name}</h3>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#d7dbdb] pt-2.5">
                    <a
                      href={previewPdf(division)}
                      download
                      aria-label={`${division.name} catalogue, PDF`}
                      className={cardLink}
                    >
                      <Icon name="download" className="size-[21px]" /> PDF
                    </a>
                    <Link
                      href={catalogueRange(division)}
                      aria-label={`View range: ${division.name}`}
                      className={cardLink}
                    >
                      View range
                    </Link>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </CatalogueSearch>
        </div>
      </section>

      <ResourcesSupport page={routes.catalogues} />
      <SalesCta />
    </>
  );
}
