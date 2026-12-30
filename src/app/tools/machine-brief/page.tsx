import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ScrollButton } from "@/components/resources/scroll-button";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectNotes } from "@/components/sections/project-notes";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { Blueprint } from "@/components/tools/blueprint";
import { BriefForm } from "@/components/tools/brief-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { toolModels } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

const title = "Build a machine brief";
const summary =
  "Outline the workpiece and the operations you need. Sahil engineering can then assess feasibility and options.";

export const metadata: Metadata = {
  title,
  description: summary,
  alternates: { canonical: routes.machineBrief },
};

export default function MachineBriefPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Products", href: routes.products }]}
        current={{ label: title, href: routes.machineBrief }}
      />
      <PageHero
        eyebrow="Machine planning"
        title={[title]}
        text={summary}
        tone="deep"
        photo="half"
        actions={<ScrollButton section="brief">Start your brief</ScrollButton>}
      >
        <Blueprint notes={["Workpiece", "Material", "Main operation"]} />
      </PageHero>
      <ProjectNotes
        closed
        eyebrow="Project notes"
        title="Start with three details"
        fields={[
          { name: "Workpiece", hint: "Part name or blank" },
          { name: "Operation", hint: "Machining operation" },
          { name: "Quantity", hint: "Parts per month" },
        ]}
        subject={title}
        enquiryHref={routes.engineeringEnquiry}
      />
      <section id="brief" className="section-y scroll-mt-20">
        <div className="wrap">
          <SectionHeading bar title="Application requirements" className="mb-5" />
          <Suspense fallback={<div className="min-h-[40rem]" />}>
            <BriefForm models={toolModels} />
          </Suspense>
        </div>
      </section>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
