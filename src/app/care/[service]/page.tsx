import type { Metadata } from "next";
import { CareRequestButton, MachineIdentity } from "@/components/care/care-request";
import { AppStores } from "@/components/company/app-stores";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { PageHero } from "@/components/sections/page-hero";
import { PairCalculator } from "@/components/sections/pair-calculator";
import { PhotoChecklist } from "@/components/sections/photo-checklist";
import { ProjectNotes } from "@/components/sections/project-notes";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ReadyList } from "@/components/sections/ready-list";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepNav } from "@/components/sections/step-nav";
import { TextBlock } from "@/components/sections/text-block";
import { TopicBar } from "@/components/sections/topic-bar";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { careServices, relatedLinks } from "@/data/care";
import { slugOf } from "@/lib/catalogue";
import { careEnquiry, routes } from "@/lib/routes";

type Props = { params: Promise<{ service: string }> };

export const generateStaticParams = () => careServices.map(({ href }) => ({ service: slugOf(href) }));

const find = async (params: Props["params"]) => {
  const { service } = await params;
  return careServices.find(({ href }) => slugOf(href) === service);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await find(params);
  if (!service) return notBuiltMetadata;
  return { title: `${service.name} · CARE`, description: service.text, alternates: { canonical: service.href } };
}

const toolNames = { checks: "Preparation checklist", notes: "Project notes", questions: "Review questions" };

export default async function CareServicePage({ params }: Props) {
  const service = await find(params);
  if (!service) return <NotBuilt path={["care", (await params).service]} />;

  const { name, action, enquiry, tool, question } = service;
  const enquiryHref = careEnquiry(enquiry);
  const request = { service: name, action, enquiry };
  const app = service.href === routes.appSupport;

  const questions = [
    question,
    {
      title: "Can I include supporting documents?",
      text: "Mention any supporting records in the enquiry and arrange a secure transfer directly with CARE. Share only authorised material.",
    },
    {
      title: "What happens after a request?",
      text: app
        ? "The team reviews the affected platform and the information you provide."
        : "CARE checks the serial number, service records and agreed scope for your Sahil-supplied machine before confirming the available next steps.",
    },
  ];

  return (
    <>
      {service.track && (
        <TopicBar topic="Service & spare parts">
          <TextLink href={routes.serviceRequest}>Track a sample request</TextLink>
        </TopicBar>
      )}
      <Breadcrumbs parents={[{ label: "CARE", href: routes.care }]} current={{ label: name, href: service.href }} />
      <PageHero
        eyebrow="CARE / Sahil Machines"
        title={[name]}
        text={service.text}
        tone={service.dark ? "royal" : "sky"}
        photo="half"
        breakTitle={service.breakTitle}
        tight={service.tight}
        actions={<CareRequestButton {...request} />}
      >
        <PhotoChecklist {...service.hero} tone="blue" />
      </PageHero>

      {tool.kind === "calculator" ? (
        <PairCalculator tool={tool} />
      ) : (
        <ProjectNotes
          eyebrow={toolNames[tool.kind]}
          title={tool.title}
          fields={tool.fields}
          checks={tool.kind === "checks"}
          questions={tool.kind === "questions"}
          closed={tool.kind === "notes" && tool.closed}
          subject={name}
          enquiryHref={enquiryHref}
        />
      )}
      <StepNav
        tone="blue"
        items={[
          ...(app ? [{ label: "Get the Sahil CNC app", section: "app" }] : []),
          { label: "Prepare your request", section: "prepare" },
          { label: "Before you enquire", section: "questions" },
          { label: "Related support", section: "related" },
        ]}
      />

      {app && (
        <section id="app" className="section-y">
          <div className="wrap">
            <SectionHeading size="title" title="Get the Sahil CNC app" bar className="mb-4">
              <TextLink href={routes.digitalPlatforms}>Digital platforms</TextLink>
            </SectionHeading>
            <Button href={routes.app} className="mb-1 normal-case! max-md:mb-[22px] max-md:px-3.5! max-md:text-[13px]!">
              Try The iOS & Android Preview
            </Button>
            <AppStores />
          </div>
        </section>
      )}

      <section id="prepare" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" eyebrow="CARE checklist" title="Prepare your request" className="mb-4" />
          <div className="grid items-center gap-[18px] md:grid-cols-2 md:gap-[52px]">
            <ReadyList card label="Prepare your request" items={service.prepare} />
            {app ? (
              <TextBlock
                title="Share only what is needed"
                text="Never include passwords, login codes or confidential project information."
              >
                <CareRequestButton {...request} />
              </TextBlock>
            ) : (
              <MachineIdentity {...request} />
            )}
          </div>
        </div>
      </section>

      <section id="questions" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" title="Before you enquire" bar className="mb-4" />
          <Accordion
            size="list"
            defaultOpen={null}
            items={questions.map(({ title, text }) => ({
              title,
              content: <p className="max-w-[808px] pr-7 leading-[1.61] text-[#555958]">{text}</p>,
            }))}
          />
        </div>
      </section>

      <section id="related" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" title="Related support" bar className="mb-4">
            <TextLink href={routes.care}>All CARE services</TextLink>
          </SectionHeading>
          <RowLinks compact links={relatedLinks(service)} />
        </div>
      </section>

      <QuickQuestion
        title="Send a short question instead"
        question={service.ask}
        subject={name}
        enquiryHref={enquiryHref}
      />
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
