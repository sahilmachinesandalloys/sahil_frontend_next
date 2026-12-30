import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { DarkBand } from "@/components/sections/dark-band";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { JumpTo } from "@/components/sections/jump-to";
import { LinkFinder } from "@/components/sections/link-finder";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepColumns } from "@/components/sections/step-columns";
import { StepNav } from "@/components/sections/step-nav";
import { TopicBar } from "@/components/sections/topic-bar";
import { SolutionCard } from "@/components/solution/solution-card";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { slugOf } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { solutionGroups, solutions } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Machining solutions",
  description:
    "Engineering help for difficult parts: heavy-duty, precision and 5-axis machining, workholding, automation and turnkey manufacturing.",
  alternates: { canonical: routes.solutions },
};

const heroTiles = [
  { title: "Heavy machining", href: routes.heavyDuty, image: "/images/home/hero-vertical-turning.jpg" },
  { title: "Turn & mill", href: routes.processIntegration, image: "/images/industries/flange.jpg" },
  { title: "Workholding", href: "/solutions/tooling-and-workholding/", image: "/images/menu/boring.jpg" },
];

const approach = [
  { title: "Define", text: "Identify the part, critical features and required output." },
  { title: "Plan", text: "Set the datums and machining sequence." },
  { title: "Select", text: "Check the machine, tooling and fixture together." },
  { title: "Prove", text: "Evaluate a representative component." },
  { title: "Accept", text: "Compare the results with the agreed criteria." },
];

const productLinks = [
  { label: "Machines", href: routes.machines },
  { label: "Industries", href: routes.industries },
  { label: "Automation & Accessories", href: routes.accessories },
];
const learningLinks = [
  { label: "Machining videos", href: routes.videos },
  { label: "CNC Academy", href: routes.academy },
  { label: "Case studies", href: routes.caseStudies },
];

const links = solutions.map(({ name, href }) => ({ label: name, href }));

/** The solutions of the banner come first in the list, then the other pages. */
const featured = heroTiles.map((tile) => tile.href);
const jumpLinks = [
  ...featured.map((href) => links.find((link) => link.href === href)!),
  ...links.filter((link) => !featured.includes(link.href)),
  ...productLinks,
  { label: "Videos", href: routes.videos },
  { label: "CNC Academy", href: routes.academy },
  { label: "Case Studies", href: routes.caseStudies },
];

/** Anchor of a group, e.g. "engineering-manufacturing". */
const sectionId = (group: string) => slugOf(`/${group.toLowerCase().replace(/[^a-z]+/g, "-")}/`);

export default function SolutionsPage() {
  return (
    <>
      <TopicBar topic="Application engineering">
        <TextLink href={routes.findByWorkpiece}>Choose by workpiece</TextLink>
      </TopicBar>
      <Breadcrumbs current={{ label: "Machining solutions", href: routes.solutions }} />
      <PageHero
        eyebrow="Application engineering"
        title={["Machining solutions"]}
        text="Start with the feature that is hardest to machine. Work backwards from its tolerance, material and production volume."
        tone="steel"
        photo="half"
        actions={
          <Button href={routes.engineeringEnquiry} className="max-md:px-3.5! max-md:text-[13px]!">
            Engineering enquiry
          </Button>
        }
      >
        <HeroTiles tiles={heroTiles} />
      </PageHero>

      <LinkFinder
        eyebrow="Explore"
        title="Find an engineering solution"
        placeholder="Search by production challenge"
        links={links}
      />
      <StepNav
        warm
        items={[
          ...solutionGroups.map((group) => ({ label: group, section: sectionId(group) })),
          { label: "From drawing to acceptance", section: "approach" },
        ]}
      />

      {solutionGroups.map((group, i) => (
        <section key={group} id={sectionId(group)} className={cn("section-y", i % 2 === 1 && "bg-sand")}>
          <div className="wrap">
            <SectionHeading
              size="title"
              eyebrow={`0${i + 1} / 0${solutionGroups.length}`}
              title={group}
              className="mb-4"
            />
            <RevealGroup className="grid gap-4 md:grid-cols-2">
              {solutions
                .filter((solution) => solution.group === group)
                .map((solution, n) => (
                  <RevealItem key={solution.href} from={n % 2 ? "right" : "left"}>
                    <SolutionCard solution={solution} />
                  </RevealItem>
                ))}
            </RevealGroup>
          </div>
        </section>
      ))}

      <section id="approach" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading
            size="title"
            eyebrow="Engineering approach"
            title="From drawing to acceptance"
            className="mb-4"
          />
          <StepColumns steps={approach} />
        </div>
      </section>

      <section className="section-y">
        <div className="wrap">
          <SectionHeading size="title" title="Continue your technical review" bar className="mb-4" />
          <div className="grid gap-[18px] md:grid-cols-2 md:gap-[52px]">
            <RowLinks compact links={productLinks} />
            <RowLinks compact links={learningLinks} />
          </div>
        </div>
      </section>

      <JumpTo label="Engineering solution" links={jumpLinks} />
      <DarkBand
        accent
        title="Bring us a machining problem."
        text="Share the feature, the material and the constraint you want to resolve."
      >
        <Button href={routes.engineeringEnquiry}>Engineering Enquiry</Button>
      </DarkBand>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
