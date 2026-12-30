import type { Metadata } from "next";
import { TopicTool } from "@/components/company/topic-tool";
import { WorksPhoto } from "@/components/company/works-photo";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { HeroPicture } from "@/components/sections/hero-picture";
import { PageHero } from "@/components/sections/page-hero";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepColumns } from "@/components/sections/step-columns";
import { StepNav } from "@/components/sections/step-nav";
import { blockLink } from "@/components/sections/text-block";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { companyTopics } from "@/data/company-topics";
import { slugOf } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ topic: string }> };

export const generateStaticParams = () => companyTopics.map(({ href }) => ({ topic: slugOf(href) }));

const find = async (params: Props["params"]) => {
  const { topic } = await params;
  return companyTopics.find(({ href }) => slugOf(href) === topic);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = await find(params);
  if (!topic) return notBuiltMetadata;
  return { title: topic.name, description: topic.summary, alternates: { canonical: topic.href } };
}

export default async function CompanyTopicPage({ params }: Props) {
  const topic = await find(params);
  if (!topic) return <NotBuilt path={["company", (await params).topic]} />;

  const {
    name,
    action,
    hero,
    tool,
    ask,
    focus,
    discussTitle = "What to discuss",
    enquiryHref = routes.engineeringEnquiry,
  } = topic;
  const question = <QuickQuestion title={ask.title} question={ask.question} subject={name} enquiryHref={enquiryHref} />;
  /** Pages with a notes form show the single question later, so two forms never follow each other. */
  const hasNotes = tool.kind === "notes" || tool.kind === "questions";

  return (
    <>
      <Breadcrumbs parents={[{ label: "Company", href: routes.company }]} current={{ label: name, href: topic.href }} />
      <PageHero
        eyebrow="Company / Sahil Machines"
        title={[name]}
        text={topic.summary}
        tone={hero.tone}
        flip={hero.flip}
        photo={hero.photo ?? "half"}
        actions={
          <Button href={action.href} className="max-md:px-3.5! max-md:text-[13px]!">
            {action.label}
          </Button>
        }
      >
        <HeroPicture hero={hero} />
      </PageHero>

      <TopicTool tool={tool} subject={name} enquiryHref={enquiryHref} />
      <StepNav
        warm
        items={[
          { label: focus.title, section: "focus" },
          { label: discussTitle, section: "discuss" },
          { label: "Explore further", section: "further" },
        ]}
      />
      {!hasNotes && question}

      <section id="focus" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" eyebrow="Sahil Machines / India" title={focus.title} className="mb-4" />
          <WorksPhoto
            image={focus.image}
            alt={focus.imageAlt}
            whole={focus.whole}
            caption="Sahil Machines · Make in India"
            title={focus.heading}
            text={focus.text}
          >
            <TextLink href={enquiryHref} className={blockLink}>
              {focus.cta}
            </TextLink>
          </WorksPhoto>
        </div>
      </section>

      <section id="discuss" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" title={discussTitle} bar className="mb-4" />
          <StepColumns compact steps={topic.discuss} />
        </div>
      </section>

      <section id="further" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" title="Explore further" bar className="mb-4">
            <TextLink href={routes.company}>Company overview</TextLink>
          </SectionHeading>
          <RowLinks compact links={topic.further} />
        </div>
      </section>

      {hasNotes && question}
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
