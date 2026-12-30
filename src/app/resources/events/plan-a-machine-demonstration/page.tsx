import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ArticleLayout, articleText, articleTitle } from "@/components/resources/article-layout";
import { ContinueExploring } from "@/components/resources/continue-exploring";
import { ReadyList } from "@/components/sections/ready-list";
import { ScrollButton } from "@/components/resources/scroll-button";
import { TextDownload } from "@/components/resources/text-download";
import { PhotoChecklist } from "@/components/sections/photo-checklist";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectNotes } from "@/components/sections/project-notes";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { events } from "@/data/resources";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

const [visit] = events;
const back = { label: "Events", href: routes.events };

const checklist = [
  "The model or machining process I want to see",
  "Material, dimensions and mass of the part",
  "The feature I want the engineer to review",
  "Preferred dates and number of visitors",
];

export const metadata: Metadata = {
  title: visit.title,
  description: visit.text,
  alternates: { canonical: visit.href },
};

export default function DemonstrationPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Media Centre", href: routes.mediaCentre }, back]}
        current={{ label: visit.title, href: visit.href }}
      />
      <PageHero
        eyebrow={visit.tag}
        title={[visit.title]}
        text={visit.text}
        tone="warm"
        flip
        photo="wide"
        actions={
          <ScrollButton section="article" down>
            Plan a visit
          </ScrollButton>
        }
      >
        <PhotoChecklist
          title="Demonstration brief"
          image="/images/machines/bg-70.jpg"
          items={["Sample material", "Critical cut", "Inspection method"]}
          className="shadow-[6px_6px_0_rgb(182_74_25/0.12)]"
        />
      </PageHero>

      <ProjectNotes
        eyebrow="Project notes"
        title="What would you like to see?"
        fields={[
          { name: "Part or blank", hint: "Outside dimensions and material" },
          { name: "Operation to prove", hint: "Feature and datum" },
          { name: "Evidence to take away", hint: "Reading, report or sample" },
        ]}
        subject={visit.title}
        enquiryHref={routes.contact}
      />

      <ArticleLayout contact="Request a visit" topic={visit.title}>
        <h2 className={articleTitle}>Your visit checklist</h2>
        <p className={cn(articleText, "mt-[11px] md:mt-4")}>
          Mark what you have ready for the discussion. Confirm the date, venue and machine availability with Sahil
          before you travel.
        </p>
        <ReadyList label="Your visit checklist" items={checklist} />
        <TextDownload
          label="Save blank checklist · TXT"
          title={visit.title}
          lines={checklist.map((item) => `[ ] ${item}`)}
        />
      </ArticleLayout>

      <ContinueExploring
        back={back}
        links={[
          { label: "Machining films", href: routes.videos },
          { label: "Browse the range", href: routes.catalogues },
        ]}
      />
      <QuickQuestion
        title="Plan your demonstration"
        question="Which sample should we discuss?"
        subject={visit.title}
        enquiryHref={routes.contact}
      />
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
