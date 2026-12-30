import type { Metadata } from "next";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CaptionPhoto } from "@/components/sections/caption-photo";
import { DarkBand } from "@/components/sections/dark-band";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectNotes } from "@/components/sections/project-notes";
import { QuickQuestion } from "@/components/sections/quick-question";
import { SalesCta } from "@/components/sections/sales-cta";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Interested in machine tools? Introduce your experience and the work you want to pursue at Sahil Machines in Batala.",
  alternates: { canonical: routes.careers },
};

const areas = [
  {
    title: "Design and application engineering",
    text: "Describe a machine, fixture or manufacturing challenge you have worked on. Include the tools you used and your own contribution.",
  },
  {
    title: "Production and quality",
    text: "Tell us about your machining, assembly, metrology or inspection experience and the equipment you know.",
  },
  {
    title: "Service and customer support",
    text: "Share your commissioning, maintenance or operator training experience and your availability for travel.",
  },
];

export default function CareersPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Company", href: routes.company }]}
        current={{ label: "Careers", href: routes.careers }}
      />
      <PageHero
        eyebrow="Company / Sahil Machines"
        title={["Careers"]}
        text="Interested in machine tools? Introduce your experience and the work you want to pursue in Batala."
        tone="warm"
        photo="half"
        actions={
          <TopicButton topic="Careers" className="max-md:px-3.5! max-md:text-[13px]!">
            Career Enquiry
          </TopicButton>
        }
      >
        <CaptionPhoto
          image="/images/home/plant.jpg"
          label="Working in Batala"
          caption="Explore roles"
          className="shadow-[6px_6px_0_rgb(182_74_25/0.12)] md:min-h-[clamp(220px,18.5vw,326px)] xl:-mr-[calc(var(--gutter)*0.79)]"
        />
      </PageHero>

      <ProjectNotes
        eyebrow="Project notes"
        title="Prepare a role enquiry"
        fields={[
          { name: "Area of interest", hint: "Design, production or service" },
          { name: "Experience", hint: "Processes and machines" },
          { name: "Practical skill", hint: "One type of work you can demonstrate" },
        ]}
        subject="Careers"
        enquiryHref={routes.contact}
      />

      <section className="section-y">
        <div className="wrap">
          <SectionHeading
            size="title"
            title="Where would you like to contribute?"
            bar
            lead="Use these areas to describe your interests. Our team can confirm any current vacancies."
            className="mb-4"
          />
          <Accordion
            size="list"
            defaultOpen={null}
            items={areas.map(({ title, text }) => ({
              title,
              content: <p className="max-w-[808px] pr-7 leading-[1.61] text-[#555958]">{text}</p>,
            }))}
          />
        </div>
      </section>

      <QuickQuestion
        title="Careers enquiry"
        question="What role and machining experience would you like to discuss?"
        subject="Careers"
        enquiryHref={routes.contact}
      />
      <DarkBand
        accent
        title="Introduce yourself"
        text="Include your preferred role, location and relevant experience. Leave out identity documents, salary records and confidential drawings."
      >
        <TopicButton topic="Careers">Career Enquiry</TopicButton>
        <Button href={routes.about} variant="ghost">
          About us
        </Button>
      </DarkBand>
      <SalesCta />
    </>
  );
}
