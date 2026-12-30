import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CaptionPhoto } from "@/components/sections/caption-photo";
import { PageHero } from "@/components/sections/page-hero";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { blockLink, TextBlock } from "@/components/sections/text-block";
import { TileStrip } from "@/components/sections/tile-strip";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { textLinkClass } from "@/components/ui/text-link";
import { company } from "@/data/company";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Meet Sahil Gill, Chief Executive Officer of Sahil Machines in Batala, Punjab, India.",
  alternates: { canonical: routes.leadership },
};

const teams = [
  { label: "New machine", href: routes.contact, image: "/images/company/new-machine.jpg" },
  { label: "Technical support", href: routes.serviceRequest, image: "/images/menu/boring.jpg", cover: true },
  { label: "Partnerships", href: routes.partners, image: "/images/menu/plant.jpg", cover: true },
];

export default function LeadershipPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Company", href: routes.company }]}
        current={{ label: "Leadership", href: routes.leadership }}
      />
      <PageHero
        eyebrow="Company / Sahil Machines"
        title={["Leadership"]}
        text="Meet the chief executive of Sahil Machines."
        tone="warm"
        photo="half"
        actions={
          <Button href={routes.values} className="max-md:px-3.5! max-md:text-[13px]!">
            Our values
          </Button>
        }
      >
        <CaptionPhoto
          image="/images/machines/bg-70.jpg"
          label="Company direction"
          caption="Leadership"
          className="md:min-h-[clamp(220px,18.5vw,326px)] xl:-mr-[calc(var(--gutter)*0.79)]"
        />
      </PageHero>

      <TileStrip eyebrow="Quick access" title="Reach the right team" items={teams} />
      <QuickQuestion
        title="Contact the team"
        question="Which department should review your question?"
        subject="Leadership"
        enquiryHref={routes.contact}
      />

      <section className="section-y">
        <div className="wrap">
          <SectionHeading size="title" eyebrow="Executive leadership" title="Sahil Gill" className="mb-4" />
          <div className="grid items-center gap-[18px] md:grid-cols-2 md:gap-[52px]">
            <TextBlock title="Chief Executive Officer" text="Sahil Machines · Batala, Punjab, India">
              <a href={company.ceoLinkedIn} target="_blank" rel="noreferrer" className={cn(textLinkClass, blockLink)}>
                View CEO profile on LinkedIn
              </a>
            </TextBlock>
            <TextBlock
              title="Corporate enquiries"
              text="For business collaboration, supplier registration or a channel enquiry, introduce your organisation to the relevant team."
            >
              <RowLinks
                compact
                links={[
                  { label: "Partner With Us", href: routes.partners },
                  { label: "Contact & Enquiry", href: routes.contact },
                ]}
              />
            </TextBlock>
          </div>
        </div>
      </section>

      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
