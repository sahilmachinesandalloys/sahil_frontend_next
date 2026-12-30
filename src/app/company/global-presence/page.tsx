import type { Metadata } from "next";
import { DestinationPhoto } from "@/components/company/destination-photo";
import { TopicLink } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LinkFinder } from "@/components/sections/link-finder";
import { PageHero } from "@/components/sections/page-hero";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepNav } from "@/components/sections/step-nav";
import { blockLink, TextBlock } from "@/components/sections/text-block";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { company } from "@/data/company";
import { countries } from "@/data/countries";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Global Presence",
  description: "Our team in Batala, India coordinates domestic and international machine enquiries.",
  alternates: { canonical: routes.globalPresence },
};

export default function GlobalPresencePage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Company", href: routes.company }]}
        current={{ label: "Global Presence", href: routes.globalPresence }}
      />
      <PageHero
        eyebrow="Company / Sahil Machines"
        title={["Global Presence"]}
        text="Our team in Batala, India coordinates domestic and international machine enquiries."
        tone="warm"
        photo="half"
        actions={
          <Button href={routes.globalMarkets} className="max-md:px-3.5! max-md:text-[13px]!">
            Explore global markets
          </Button>
        }
      >
        <DestinationPhoto image="/images/company/global.jpg" countries={countries} />
      </PageHero>

      <LinkFinder
        eyebrow="Explore"
        title="Explore export destinations"
        placeholder="Find a country for your next project"
        links={countries}
      />
      <StepNav
        warm
        items={[
          { label: "Contact our headquarters", section: "headquarters" },
          { label: "Explore by requirement", section: "requirement" },
        ]}
      />
      <QuickQuestion
        title="Discuss an installation"
        question="Where will the machine be installed?"
        subject="Global Presence"
        enquiryHref={routes.contact}
      />

      <section id="headquarters" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" eyebrow="Sales and service" title="Contact our headquarters" className="mb-4" />
          <div className="grid items-center gap-[18px] md:grid-cols-2 md:gap-[52px]">
            <TextBlock title="Batala, Punjab · India" text={company.address.join(", ")}>
              <TextLink href={routes.contact} className={blockLink}>
                Contact and directions
              </TextLink>
            </TextBlock>
            <TextBlock
              title="Planning an international installation?"
              text="Tell us the destination country, installation city, local electrical supply and the documentation needed for your site."
            >
              <TopicLink topic="International installation">International Enquiry</TopicLink>
            </TextBlock>
          </div>
        </div>
      </section>

      <section id="requirement" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" title="Explore by requirement" bar className="mb-4" />
          <RowLinks
            compact
            links={[
              { label: "Global Markets", href: routes.globalMarkets },
              { label: "Industries", href: routes.industries },
              { label: "Installation & Commissioning", href: routes.installation },
              { label: "CARE", href: routes.care },
            ]}
          />
        </div>
      </section>

      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
