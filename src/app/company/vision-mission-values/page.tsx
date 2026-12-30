import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/sections/page-hero";
import { PhotoStory } from "@/components/sections/photo-story";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepColumns } from "@/components/sections/step-columns";
import { StepNav } from "@/components/sections/step-nav";
import { StepsPhoto } from "@/components/sections/steps-photo";
import { TextBlock } from "@/components/sections/text-block";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Vision, Mission & Values",
  description:
    "What Sahil Machines aims to build, how we work with customers and what guides our engineering decisions.",
  alternates: { canonical: routes.values },
};

const chapters = [
  {
    title: "Design",
    text: "Ask how the workpiece drawing informs the machine configuration.",
    image: "/images/menu/gear.jpg",
    link: { label: "Research & Development", href: routes.research },
  },
  {
    title: "Quality",
    text: "Ask to review an example of a machine acceptance test.",
    image: "/images/menu/boring.jpg",
    link: { label: "Quality", href: routes.quality },
  },
  {
    title: "Support",
    text: "Agree who will handle service after commissioning.",
    image: "/images/home/plant.jpg",
    link: { label: "CARE", href: routes.care },
  },
];

const values = [
  {
    title: "Listen first",
    text: "Understand the cut, the material and the operator’s needs before choosing a machine.",
  },
  {
    title: "Be specific",
    text: "Agree on the working envelope, acceptance criteria and limits of the proposed configuration.",
  },
  { title: "Stay involved", text: "Plan for operator training, spares and maintenance alongside the machine." },
];

export default function ValuesPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Company", href: routes.company }]}
        current={{ label: "Vision, Mission & Values", href: routes.values }}
      />
      <PageHero
        eyebrow="Company / Sahil Machines"
        title={["Vision, Mission & Values"]}
        breakTitle
        text="What we aim to build, how we work with customers and what guides our engineering decisions."
        tone="warm"
        photo="half"
        actions={
          <Button href={routes.whySahil} className="max-md:px-3.5! max-md:text-[13px]!">
            Why Sahil Machines
          </Button>
        }
      >
        <StepsPhoto
          image="/images/company/vision.jpg"
          label="What guides us"
          steps={["Vision", "Mission", "Values"]}
          className="border-b-4 border-[#ed5923]"
        />
      </PageHero>

      <PhotoStory eyebrow="Sahil Machines / Batala" title="What to ask on a factory visit" chapters={chapters} />
      <StepNav
        warm
        items={[
          { label: "Engineering with a purpose", section: "direction" },
          { label: "Values in practice", section: "values" },
        ]}
      />
      <QuickQuestion
        title="Project expectations"
        question="Which commitment would you like confirmed in writing?"
        subject="Vision, Mission & Values"
        enquiryHref={routes.contact}
      />

      <section id="direction" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" eyebrow="Our direction" title="Engineering with a purpose" className="mb-4" />
          <div className="grid gap-[18px] md:grid-cols-2 md:gap-[52px]">
            <TextBlock
              title="Our vision"
              text="Indian machine tools that manufacturers around the world can put to work on demanding components."
            />
            <TextBlock
              title="Our mission"
              text="Connect machine design, manufacturing and service to the work that happens on the customer’s shop floor."
            />
          </div>
        </div>
      </section>

      <section id="values" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" title="Values in practice" bar className="mb-4">
            <TextLink href={routes.care}>Explore CARE</TextLink>
          </SectionHeading>
          <StepColumns compact steps={values} />
        </div>
      </section>

      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
