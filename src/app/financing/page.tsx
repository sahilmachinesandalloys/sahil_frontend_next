import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FinancingForm } from "@/components/partners/financing-form";
import { ScrollButton } from "@/components/resources/scroll-button";
import { PageHero } from "@/components/sections/page-hero";
import { PairCalculator } from "@/components/sections/pair-calculator";
import { PhotoChecklist } from "@/components/sections/photo-checklist";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { SideNote } from "@/components/sections/side-note";
import { StepColumns } from "@/components/sections/step-columns";
import { StepNav } from "@/components/sections/step-nav";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { catalogue } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "CNC Machine Financing",
  description: "Plan a machine purchase around your production needs, installation costs and commissioning schedule.",
  alternates: { canonical: routes.financing },
};

const name = "Invest in Technology. Build Your Future.";
const enquiryHref = `${routes.contact}?type=financing`;

const budget = [
  { title: "Select the machine", text: "Define the work envelope, control, tooling and fixtures you need." },
  { title: "Include site costs", text: "Allow for transport, foundations, rigging, utilities and operator training." },
  {
    title: "Set a schedule",
    text: "Work back from your first production run to set milestones for acceptance and delivery.",
  },
];

const questions = [
  {
    title: "Does Sahil Machines lend directly?",
    text: "Sahil Machines provides machine selection and quotation support. Funding is a separate arrangement with a provider of your choice.",
  },
  {
    title: "What should I prepare?",
    text: "Have your company details, installation site, intended model, indicative budget and purchase schedule ready. Please keep bank records and financial documents out of the enquiry.",
  },
  {
    title: "What does a quotation cover?",
    text: "Check the scope for tooling, freight, commissioning and training. Ask the team to identify any exclusions in writing.",
  },
];

const resources = [
  { label: "Catalogues", href: routes.catalogues },
  { label: "Installation & commissioning", href: routes.installation },
  { label: "Operator and maintenance training", href: routes.training },
];

const families = catalogue.families.map((family) => ({
  name: family.name,
  models: catalogue.models
    .filter(({ familyId }) => familyId === family.id)
    .map(({ code, href, image }) => ({ code, href, image })),
}));

const paragraph = "max-w-[827px] text-pretty text-base leading-[1.68] text-[#555958] md:text-[clamp(16px,1.08vw,19px)]";

export default function FinancingPage() {
  return (
    <>
      <Breadcrumbs current={{ label: name, href: routes.financing }} />
      <PageHero
        eyebrow="CNC Machine Financing"
        title={["Invest in Technology.", "Build Your Future."]}
        small
        text="Plan a machine purchase around your production needs, installation costs and commissioning schedule."
        tone="sea"
        flip
        actions={
          <>
            <ScrollButton section="investment-enquiry" look="orange">
              Plan your investment
            </ScrollButton>
            <Button href={routes.products} variant="outline">
              Explore products
            </Button>
          </>
        }
      >
        <PhotoChecklist
          title="Purchase planning"
          image="/images/machines/cnc-vtl-5000.jpg"
          items={["Machine selection", "Project budget", "Installation site"]}
          tone="green"
        />
      </PageHero>

      <PairCalculator
        tool={{
          kind: "calculator",
          title: "Estimate the amount to finance",
          labels: ["Machine budget (₹)", "Initial payment (₹)"],
          resultLabel: "Balance before charges (₹)",
          formula: "difference",
          example: [5000000, 1000000],
          note: "Illustrative amount only. Excludes charges and financing terms.",
        }}
      />
      <StepNav
        tone="green"
        items={[
          { label: "What will the investment deliver?", section: "investment" },
          { label: "Build a project budget", section: "budget" },
          { label: "Financing assistance", section: "assistance" },
          { label: "Frequently asked questions", section: "questions" },
        ]}
      />
      <QuickQuestion
        title="Finance enquiry"
        question="Which model and installation location are planned?"
        subject="CNC Machine Financing"
        enquiryHref={enquiryHref}
      />

      <section id="investment" className="section-y">
        <div className="wrap">
          <SectionHeading
            size="title"
            eyebrow="Manufacturing investment"
            title="What will the investment deliver?"
            className="mb-4"
          />
          <p className={paragraph}>
            Start with a part you make today. Record its cycle time, setup changes and inspection requirements. Use
            these figures to compare your current process with the proposed machine.
          </p>
        </div>
      </section>

      <section id="budget" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" bar title="Build a project budget" className="mb-4">
            <TextLink href={routes.machineSelector}>Machine selector</TextLink>
            <TextLink href={routes.compare}>Compare models</TextLink>
          </SectionHeading>
          <StepColumns compact steps={budget} />
        </div>
      </section>

      <section id="assistance" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" bar title="Financing assistance" className="mb-4" />
          <p className={paragraph}>
            Ask Sahil Machines for the technical scope and quotation details your funding provider needs. Discuss
            eligibility, security, repayment terms and fees directly with your provider.
          </p>
        </div>
      </section>

      <section id="investment-enquiry" className="section-y scroll-mt-24 bg-sand">
        <div className="wrap">
          <SectionHeading
            size="title"
            bar
            title="Start your investment enquiry"
            lead="Choose a family and model. On the enquiry form, include your project budget, currency and intended purchase date."
            className="mb-4"
          />
          <FinancingForm families={families} />
        </div>
      </section>

      <section id="questions" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" bar title="Frequently asked questions" className="mb-4" />
          <Accordion
            size="list"
            defaultOpen={null}
            items={questions.map(({ title, text }) => ({
              title,
              content: <p className="max-w-[808px] pr-7 leading-[1.61] text-[#555958]">{text}</p>,
            }))}
          />
          <SideNote>
            Financing is subject to the provider’s independent assessment. An enquiry carries no guarantee of approval
            or specific terms.
          </SideNote>
        </div>
      </section>

      <section id="resources" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" bar title="Investment resources" className="mb-4" />
          <RowLinks compact links={resources} />
        </div>
      </section>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
