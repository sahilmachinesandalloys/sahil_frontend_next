import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JumpList } from "@/components/sections/jump-list";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { TopicBar } from "@/components/sections/topic-bar";
import { FamilySelector } from "@/components/tools/family-selector";
import { OperationPicker } from "@/components/tools/operation-picker";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { catalogue, toolModels } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

const title = "Machine selector";
const summary = "Start with the operation. Follow the machine range to a family and review every available model.";

export const metadata: Metadata = {
  title,
  description: summary,
  alternates: { canonical: routes.machineSelector },
};

/** Turning, Milling and Boring. */
const divisionLinks = catalogue.divisions
  .slice(0, 3)
  .map(({ name, href }) => ({ label: name.replace(" Machines", ""), href }));

export default function MachineSelectorPage() {
  return (
    <>
      <TopicBar topic="Application engineering">
        <TextLink href={routes.findByWorkpiece}>Choose by workpiece</TextLink>
      </TopicBar>
      <Breadcrumbs
        parents={[{ label: "Products", href: routes.products }]}
        current={{ label: title, href: routes.machineSelector }}
      />
      <PageHero eyebrow="Machine planning" title={[title]} text={summary} tone="frost" photo="half">
        <JumpList links={divisionLinks} />
      </PageHero>
      <OperationPicker />
      <section className="section-y">
        <div className="wrap">
          <SectionHeading bar title="Select a machine family" className="mb-4 md:mb-[18px]" />
          <FamilySelector {...catalogue} models={toolModels} />
        </div>
      </section>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
