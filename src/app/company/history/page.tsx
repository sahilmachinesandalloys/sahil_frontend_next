import type { Metadata } from "next";
import { WorksPhoto } from "@/components/company/works-photo";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Reveal } from "@/components/motion/reveal";
import { CaptionPhoto } from "@/components/sections/caption-photo";
import { PageHero } from "@/components/sections/page-hero";
import { PhotoStory } from "@/components/sections/photo-story";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepNav } from "@/components/sections/step-nav";
import { blockLink, TextBlock } from "@/components/sections/text-block";
import { Button } from "@/components/ui/button";
import { IndiaFlag } from "@/components/ui/india-flag";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "History",
  description: "The story of Sahil Machines begins in Batala, Punjab, in 1965.",
  alternates: { canonical: routes.history },
};

const chapters = [
  {
    title: "1965",
    text: "The beginning of the Sahil manufacturing story in Batala.",
    image: "/images/home/plant.jpg",
    link: { label: "About Us", href: routes.about },
  },
  {
    title: "Today",
    text: "Look inside the works and explore the product range.",
    image: "/images/menu/machine.jpg",
    link: { label: "Machines", href: routes.machines },
  },
  {
    title: "Next project",
    text: "Discuss a machine for the next part on your production plan.",
    image: "/images/menu/gear.jpg",
    link: { label: "Application Engineering", href: routes.applicationEngineering },
  },
];

export default function HistoryPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Company", href: routes.company }]}
        current={{ label: "History", href: routes.history }}
      />
      <PageHero
        eyebrow="Company / Sahil Machines"
        title={["History"]}
        text="The story of Sahil Machines begins in Batala, Punjab, in 1965."
        tone="navy"
        photo="half"
        flip
        actions={
          <Button href={routes.about} className="max-md:px-3.5! max-md:text-[13px]!">
            About us
          </Button>
        }
      >
        <CaptionPhoto
          big
          underline
          image="/images/machines/vtl-2000.jpg"
          label="Manufacturing since"
          caption="1965"
          className="md:min-h-[clamp(220px,18.5vw,326px)] xl:-ml-[calc(var(--gutter)*0.65)]"
        />
      </PageHero>

      <PhotoStory eyebrow="Sahil Machines / Batala" title="From Batala to the shop floor" chapters={chapters} />
      <StepNav
        warm
        items={[
          { label: "A manufacturing home in Punjab", section: "origins" },
          { label: "SURAJ today", section: "today" },
        ]}
      />
      <QuickQuestion
        title="Company history"
        question="Which milestone would you like documented?"
        subject="History"
        enquiryHref={routes.contact}
      />

      <section id="origins" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" eyebrow="Our origins" title="A manufacturing home in Punjab" className="mb-4" />
          <div className="grid items-center gap-[18px] md:grid-cols-2 md:gap-[52px]">
            <Reveal from="left">
              <IndiaFlag className="mb-2.5 ml-[5px] h-5 w-[29px]" />
              <p className="text-[88px] font-bold leading-none tracking-[-0.085em] text-[#c54217] md:text-[clamp(88px,12vw,212px)]">
                1965
              </p>
            </Reveal>
            <TextBlock
              title="Where it began"
              text="Sahil Machines was established in Batala. The town remains the base for our headquarters and manufacturing."
            >
              <TextLink className={blockLink} href={routes.manufacturing}>
                Inside manufacturing
              </TextLink>
            </TextBlock>
          </div>
        </div>
      </section>

      <section id="today" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" title="SURAJ today" bar className="mb-4" />
          <WorksPhoto
            image="/images/menu/machine.jpg"
            alt="Machine tools in a workshop"
            caption="Sahil Machines · India"
            title="The work continues"
            text="Explore our current machine families, from vertical turning and boring to railway applications. For an earlier machine, our CARE team can start with its identification plate."
          >
            <RowLinks
              compact
              links={[
                { label: "Machines", href: routes.machines },
                { label: "CARE", href: routes.care },
                { label: "Digital Platforms", href: routes.digitalPlatforms },
              ]}
            />
          </WorksPhoto>
        </div>
      </section>

      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
