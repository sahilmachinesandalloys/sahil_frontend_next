import type { Metadata } from "next";
import { DivisionCards } from "@/components/company/division-cards";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Credentials } from "@/components/sections/credentials";
import { CtaBand } from "@/components/sections/cta-band";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { PageHero } from "@/components/sections/page-hero";
import { PhotoCards } from "@/components/sections/photo-cards";
import { PhotoStory } from "@/components/sections/photo-story";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { StatsStrip } from "@/components/sections/stats-strip";
import { StepNav } from "@/components/sections/step-nav";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { companyStats } from "@/data/home";
import { worksChapters, worksTiles } from "@/data/works";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Make in India",
  description:
    "Sahil Alloys & Machine Tools builds SURAJ machine tools in Batala, Punjab. Follow the work from the casting to the assembled machine.",
  alternates: { canonical: routes.makeInIndia },
};

const steps = [
  {
    title: "Industrial castings",
    text: "Review the material, machining allowance and inspection requirements for the casting.",
    href: routes.foundry,
    image: "/images/menu/heavy.jpg",
  },
  {
    title: "Machining & assembly",
    text: "Explore the work that goes into building and aligning the machine.",
    href: routes.manufacturing,
    image: "/images/menu/shaft.jpg",
  },
  {
    title: "Inspection & quality",
    text: "Discuss geometry checks, test components and the documents needed for acceptance.",
    href: routes.quality,
    image: "/images/menu/gear.jpg",
  },
];

const heroButton = "max-md:px-3.5! max-md:text-[13px]!";

export default function MakeInIndiaPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Company", href: routes.company }]}
        current={{ label: "Make in India", href: routes.makeInIndia }}
      />
      <PageHero
        eyebrow="Batala, Punjab / Manufacturing since 1965"
        title={["Make in India"]}
        text="Sahil Alloys & Machine Tools builds SURAJ machine tools in Batala, Punjab. Follow the work from the casting to the assembled machine."
        tone="navy"
        photo="half"
        actions={
          <>
            <Button href={routes.manufacturing} className={heroButton}>
              Our manufacturing
            </Button>
            <TopicButton topic="Factory visit" variant="ghost" className={heroButton}>
              Plan a visit
            </TopicButton>
          </>
        }
      >
        <div className="xl:-mr-[calc(var(--gutter)*0.79)]">
          <HeroTiles layout="lead" tiles={worksTiles} />
        </div>
      </PageHero>

      <StatsStrip underline stats={companyStats} label="Sahil Machines at a glance" />
      <PhotoStory eyebrow="Sahil Machines / Batala" title="Inside the Batala works" chapters={worksChapters} />
      <StepNav
        warm
        items={[
          { label: "Inside our manufacturing process", section: "process" },
          { label: "Machines built in Batala", section: "machines" },
        ]}
      />

      <section id="process" className="section-y">
        <div className="wrap">
          <SectionHeading title="Inside our manufacturing process" bar className="mb-4" />
          <PhotoCards cards={steps} />
        </div>
      </section>

      <section id="machines" className="section-y bg-mist">
        <div className="wrap">
          <SectionHeading title="Machines built in Batala" bar className="mb-4" />
          <DivisionCards detailed />
        </div>
      </section>

      <Credentials />
      <ResourcesSupport />
      <CtaBand />
    </>
  );
}
