import type { Metadata } from "next";
import { CompanyFacts } from "@/components/company/company-facts";
import { DivisionCards } from "@/components/company/division-cards";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CaptionPhoto } from "@/components/sections/caption-photo";
import { PageHero } from "@/components/sections/page-hero";
import { PhotoStory } from "@/components/sections/photo-story";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepNav } from "@/components/sections/step-nav";
import { blockLink, TextBlock } from "@/components/sections/text-block";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "About Us",
  description: "Sahil Machines manufactures machine tools under the SURAJ brand in Batala, Punjab, India.",
  alternates: { canonical: routes.about },
};

const chapters = [
  {
    title: "Application",
    text: "Define the part and the critical operation with the buyer.",
    image: "/images/menu/gear.jpg",
    link: { label: "Application Engineering", href: routes.applicationEngineering },
  },
  {
    title: "Manufacture",
    text: "Review how the machine is built and assembled.",
    image: "/images/home/plant.jpg",
    link: { label: "Make in India", href: routes.makeInIndia },
  },
  {
    title: "Prove-out",
    text: "Agree on a test part and measurement plan.",
    image: "/images/menu/boring.jpg",
    link: { label: "Quality", href: routes.quality },
  },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Company", href: routes.company }]}
        current={{ label: "About Us", href: routes.about }}
      />
      <PageHero
        eyebrow="Company / Sahil Machines"
        title={["About Us"]}
        text="Sahil Machines manufactures machine tools under the SURAJ brand in Batala, Punjab, India."
        tone="warm"
        photo="half"
        flip
        actions={
          <Button href={routes.products} className="max-md:px-3.5! max-md:text-[13px]!">
            SURAJ products
          </Button>
        }
      >
        <CaptionPhoto
          underline
          image="/images/home/plant.jpg"
          label="Sahil Machines"
          caption="From casting to cut"
          className="md:min-h-[clamp(220px,18.5vw,326px)]"
        />
      </PageHero>

      <PhotoStory eyebrow="Sahil Machines / Batala" title="Follow a project through the works" chapters={chapters} />
      <StepNav
        warm
        items={[
          { label: "The manufacturer and the machine", section: "manufacturer" },
          { label: "Our machine divisions", section: "divisions" },
        ]}
      />
      <QuickQuestion
        title="Discuss manufacturing capability"
        question="What should we demonstrate for your project?"
        subject="About Us"
        enquiryHref={routes.engineeringEnquiry}
      />
      <CompanyFacts />

      <section id="manufacturer" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" title="The manufacturer and the machine" bar className="mb-4" />
          <div className="grid gap-[18px] md:grid-cols-2 md:gap-[52px]">
            <TextBlock
              title="Sahil Machines"
              text="Our headquarters and manufacturing operations are in Batala. Domestic and international enquiries start here."
            >
              <TextLink className={blockLink} href={routes.globalPresence}>
                International enquiries
              </TextLink>
            </TextBlock>
            <TextBlock
              title="SURAJ"
              text="Look for the SURAJ name on the machine and its identification plate. The model and serial number help our team find the right service records."
            >
              <TextLink className={blockLink} href={routes.care}>
                Support for your machine
              </TextLink>
            </TextBlock>
          </div>
        </div>
      </section>

      <section id="divisions" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" title="Our machine divisions" bar className="mb-4" />
          <DivisionCards />
        </div>
      </section>

      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
