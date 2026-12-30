import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DarkBand } from "@/components/sections/dark-band";
import { PageHero } from "@/components/sections/page-hero";
import { PairCalculator } from "@/components/sections/pair-calculator";
import { ProjectNotes } from "@/components/sections/project-notes";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepColumns } from "@/components/sections/step-columns";
import { StepNav } from "@/components/sections/step-nav";
import { ApplicationExample } from "@/components/solution/application-example";
import { SolutionVisual } from "@/components/solution/solution-visual";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { slugOf } from "@/lib/catalogue";
import { routes } from "@/lib/routes";
import { solutions, solutionExample } from "@/lib/solutions";

type Props = { params: Promise<{ solution: string }> };

export const generateStaticParams = () => solutions.map(({ href }) => ({ solution: slugOf(href) }));

const find = async (params: Props["params"]) => {
  const { solution } = await params;
  return solutions.find(({ href }) => slugOf(href) === solution);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = await find(params);
  if (!solution) return {};
  return {
    title: `${solution.name} · Solutions`,
    description: `${solution.summary} ${solution.approach}`,
    alternates: { canonical: solution.href },
  };
}

const resourceLinks = [
  { label: "Machining videos", href: routes.videos },
  { label: "Case studies", href: routes.caseStudies },
  { label: "CNC Academy", href: routes.academy },
];

export default async function SolutionPage({ params }: Props) {
  const solution = await find(params);
  if (!solution) notFound();

  const { name, tool, ask, check } = solution;
  const example = solutionExample(solution);
  const enquiryHref = routes.engineeringEnquiry;
  const question = <QuickQuestion title={ask.title} question={ask.question} subject={name} enquiryHref={enquiryHref} />;
  const answer = (text: string) => <p className="max-w-[808px] pr-7 leading-[1.61] text-[#555958]">{text}</p>;

  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Solutions", href: routes.solutions }]}
        current={{ label: name, href: solution.href }}
      />
      <PageHero
        eyebrow={solution.group}
        title={[solution.title ?? name]}
        text={solution.summary}
        tone={solution.light ? "cream" : "steel"}
        photo={solution.hero.left ? "wide" : "half"}
        flip={solution.hero.left}
        stretch
        actions={
          <Button href={enquiryHref} className="max-md:px-3.5! max-md:text-[13px]!">
            Engineering enquiry
          </Button>
        }
      >
        <SolutionVisual hero={solution.hero} />
      </PageHero>

      {tool.kind === "calculator" ? (
        <PairCalculator tool={tool} />
      ) : (
        <ProjectNotes
          eyebrow={tool.kind === "questions" ? "Review questions" : "Project notes"}
          title={tool.title}
          fields={tool.fields}
          questions={tool.kind === "questions"}
          slim={tool.slim}
          hideNames
          subject={name}
          enquiryHref={enquiryHref}
        />
      )}
      <StepNav
        warm
        items={[
          { label: "Process review", section: "process-review" },
          { label: example.part.name, section: "application-example" },
          { label: "Technical resources", section: "technical-resources" },
        ]}
      />
      {tool.kind === "calculator" && question}

      <section id="process-review" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" title="Process review" bar className="mb-4" />
          <StepColumns
            steps={[
              { title: "The constraint", text: solution.constraint },
              { title: "Engineering approach", text: solution.approach },
              { title: "Acceptance check", text: check },
            ]}
          />
        </div>
      </section>

      <ApplicationExample {...example} />

      <section id="technical-resources" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" title="Technical resources" bar className="mb-4">
            <TextLink href={routes.solutions}>All solutions</TextLink>
          </SectionHeading>
          <div className="grid gap-[18px] md:grid-cols-2 md:gap-[52px]">
            <RowLinks compact links={resourceLinks} />
            <Accordion
              size="list"
              defaultOpen={null}
              items={[
                {
                  title: "What should my drawing include?",
                  content: answer(
                    "Mark the starting stock, material grade, datum features, tolerances and inspection requirements. Include batch size and volume separately.",
                  ),
                },
                { title: "How can we evaluate this approach?", content: answer(check) },
                {
                  title: "What if my workpiece is different?",
                  content: answer(
                    "Send your component description and the operation you need. The application example illustrates a selection method. A different geometry may require another machine or fixture.",
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      {tool.kind !== "calculator" && question}
      <DarkBand
        accent
        title="Discuss your application"
        text="Describe the part, the current process and the change you want to make."
      >
        <Button href={enquiryHref}>Engineering Enquiry</Button>
      </DarkBand>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
