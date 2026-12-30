import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { BrowseCards } from "@/components/product/browse-cards";
import { ModelSearch } from "@/components/product/model-search";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { HelpCards } from "@/components/sections/help-cards";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { ImageTextSection } from "@/components/sections/image-text-section";
import { JumpTo } from "@/components/sections/jump-to";
import { LinkStrip } from "@/components/sections/link-strip";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { divisionTiles, divisions, machineFaqs } from "@/data/products";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Machines",
  description:
    "Six divisions of CNC and conventional machine tools: turning, milling, boring, turn mill, railway machines and industrial castings.",
  alternates: { canonical: routes.machines },
};

export default function MachinesPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Products", href: routes.products }]}
        current={{ label: "Machines", href: routes.machines }}
      />
      <PageHero
        tone="warm"
        photo="widest"
        eyebrow="SURAJ machine tools"
        title={["Machines"]}
        text="Start with the operation or find a model by its code. Compare machine sizes and prepare a quotation request."
        actions={
          <>
            <Button href="#divisions" className="max-md:px-3.5! max-md:text-[13px]!">
              Explore Machines
            </Button>
            <Button href={routes.quote} variant="outline" className="border-ink! max-md:px-3! max-md:text-[13px]!">
              Request quotation
            </Button>
          </>
        }
      >
        <HeroTiles tiles={divisionTiles} />
      </PageHero>

      <LinkStrip
        eyebrow="SURAJ range"
        title="The machine range"
        items={divisions.map((division) => ({
          title: division.name,
          note: `${division.count} models`,
          href: division.href,
          image: division.photo,
        }))}
      />

      <section id="divisions" className="section-y">
        <div className="wrap">
          <SectionHeading title="Machine divisions" bar className="mb-4" />
          <ModelSearch
            label="Search all divisions"
            clearable
            placeholder="Search all six divisions by model code or machine name"
            className="z-10 mb-6 [&_input]:min-h-[59px]"
          />
          <BrowseCards
            toggle
            items={divisions.map((division) => ({
              title: division.name,
              text: division.use,
              href: division.href,
              image: division.photo,
              cta: "Explore division",
            }))}
          />
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="wrap">
          <SectionHeading title="Machine selection" bar className="mb-[26px]" />
          <HelpCards inDialog />
          <div className="mt-3.5 flex flex-wrap gap-x-2.5">
            <TextLink href={routes.industries}>Explore by Industry</TextLink>
            <TextLink href={routes.findByWorkpiece}>Explore by Application</TextLink>
          </div>
        </div>
      </section>

      <ImageTextSection
        image="/images/home/thumb-vertical-turning.jpg"
        imageAlt="Machining a large steel ring"
        title="Custom machine requirements"
        text="Start with the largest workpiece, material, machining process and target cycle. Our engineers can review the workholding and tooling with you."
      >
        <EnquiryButton kind="custom" variant="primary" label="Discuss a custom machine" context="Machines" />
      </ImageTextSection>

      <FaqSection items={machineFaqs} />
      <JumpTo label="Machine group" links={divisions.map((d) => ({ label: d.name, href: d.href }))} />
      <ResourcesSupport />
      <CtaBand />
    </>
  );
}
