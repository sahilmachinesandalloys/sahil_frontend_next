import type { Metadata } from "next";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CaptionPhoto } from "@/components/sections/caption-photo";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectNotes } from "@/components/sections/project-notes";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepNav } from "@/components/sections/step-nav";
import { Accordion } from "@/components/ui/accordion";
import { FactTable } from "@/components/ui/fact-table";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Ask for current documentation for your procurement, tender or supplier qualification review.",
  alternates: { canonical: routes.certifications },
};

const answers = [
  {
    title: "Does a company certificate cover my machine?",
    text: "A management system certificate has a defined organisational scope. Confirm the documents required for the individual machine and destination separately.",
  },
  {
    title: "Can I request an inspection report?",
    text: "Include the machine reference and the tests you need. The team can confirm which reports are available for your order.",
  },
];

export default function CertificationsPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Company", href: routes.company }]}
        current={{ label: "Certifications", href: routes.certifications }}
      />
      <PageHero
        eyebrow="Company / Sahil Machines"
        title={["Certifications"]}
        text="Ask for current documentation for your procurement, tender or supplier qualification review."
        tone="warm"
        photo="half"
        actions={
          <TopicButton topic="Certifications: request documentation" className="max-md:px-3.5! max-md:text-[13px]!">
            Request documentation
          </TopicButton>
        }
      >
        <CaptionPhoto
          image="/images/home/plant.jpg"
          label="Documentation"
          caption="Scope"
          className="shadow-[6px_6px_0_rgb(182_74_25/0.12)] md:min-h-[clamp(220px,18.5vw,326px)]"
        />
      </PageHero>

      <ProjectNotes
        eyebrow="Project notes"
        title="Ask for verifiable evidence"
        fields={[
          { name: "Subject", hint: "Certificate or test requested" },
          { name: "Scope", hint: "Site, process or machine covered" },
          { name: "Validity", hint: "Required date or revision" },
        ]}
        subject="Certifications"
        enquiryHref={routes.contact}
      />
      <StepNav
        warm
        items={[
          { label: "What evidence do you need?", section: "evidence" },
          { label: "Before you place an order", section: "before-order" },
        ]}
      />

      <section id="evidence" className="section-y">
        <div className="wrap">
          <SectionHeading
            size="title"
            title="What evidence do you need?"
            bar
            lead="The quality team can check document availability, issuing body, validity and scope against your request."
            className="mb-4"
          />
          <FactTable
            compact
            columns={["Purpose", "Include in your request"]}
            rows={[
              ["Supplier qualification", "Standard, legal entity, facility and required validity period"],
              ["Machine procurement", "Model, destination market and conformity requirements"],
              ["Order documentation", "Order reference, inspection scope and required report format"],
            ]}
          />
        </div>
      </section>

      <section id="before-order" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" title="Before you place an order" bar className="mb-4">
            <TextLink href={routes.quality} className="max-md:mb-2 max-md:mt-6">
              Quality and inspection
            </TextLink>
          </SectionHeading>
          <Accordion
            size="list"
            defaultOpen={null}
            items={answers.map(({ title, text }) => ({
              title,
              content: <p className="max-w-[808px] pr-7 leading-[1.61] text-[#555958]">{text}</p>,
            }))}
          />
        </div>
      </section>

      <QuickQuestion
        title="Request evidence"
        question="Which certificate, scope and current validity do you need?"
        subject="Certifications"
        enquiryHref={routes.contact}
      />
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
