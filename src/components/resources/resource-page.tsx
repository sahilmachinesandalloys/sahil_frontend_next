import { TopicButton } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { AreaNav } from "@/components/sections/area-nav";
import { DarkBand } from "@/components/sections/dark-band";
import { JumpTo } from "@/components/sections/jump-to";
import { PageHero } from "@/components/sections/page-hero";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { TileStrip } from "@/components/sections/tile-strip";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import type { ResourcePageData } from "@/types/resource";
import { DiameterQuiz } from "./diameter-quiz";
import { FollowBand } from "./follow-band";
import { Library } from "./library";
import { ResourceHero } from "./resource-hero";
import { ScrollButton } from "./scroll-button";

const bands = {
  machine: [
    "Looking for a specific machine?",
    "Give us the component size, material and operation to start a technical conversation.",
  ],
  component: [
    "Have a component in mind?",
    "Give us the component size, material and operation to start a technical conversation.",
  ],
  training: ["Bring a question to training", "Discuss the machine, the operation and your team’s experience."],
} as const;

/** Layout of every resources page with a list of cards. The parts come from `data/resource-pages.ts`. */
export function ResourcePage({ page }: { page: ResourcePageData }) {
  const { name, href, action, hero, strip, areas, library, jump, ask } = page;
  const [bandTitle, bandText] = bands[page.band];
  const jumpTo = jump && (
    <JumpTo
      label={jump.label}
      start={jump.start}
      links={[...library.items.map(({ title, href }) => ({ label: title, href })), ...jump.links]}
    />
  );

  return (
    <>
      <Breadcrumbs parents={page.parents} current={{ label: name, href }} />
      <PageHero
        eyebrow={page.eyebrow}
        title={[name]}
        text={page.summary}
        tone={hero.tone}
        flip={hero.flip}
        photo={hero.photo ?? "half"}
        actions={
          action &&
          (action.href ? (
            <Button href={action.href} className="max-md:px-3.5! max-md:text-[13px]!">
              {action.label}
            </Button>
          ) : (
            <ScrollButton section="library">{action.label}</ScrollButton>
          ))
        }
      >
        <ResourceHero hero={hero} />
      </PageHero>

      {strip && <TileStrip {...strip} />}
      {page.quiz && <DiameterQuiz />}
      {ask && <QuickQuestion {...ask} subject={name} enquiryHref={routes.contact} />}
      {areas && <AreaNav label={name} links={areas} />}
      {jump?.first && jumpTo}

      <section id="library" className="section-y">
        <div className="wrap">
          {library.title && (
            <SectionHeading title={library.title} bar className="mb-5">
              {library.link && <TextLink href={library.link.href}>{library.link.label}</TextLink>}
            </SectionHeading>
          )}
          <Library name={name} items={library.items} all={library.all} groups={library.groups} />
        </div>
      </section>

      {page.note && (
        <p className="my-5 border-l-[3px] border-[#de5026] bg-[#f1f4f6] px-[22px] py-4 text-sm leading-[1.61] text-[#3a5061]">
          {page.note}
        </p>
      )}
      {!jump?.first && jumpTo}

      <DarkBand title={bandTitle} text={bandText}>
        {page.band === "training" ? (
          <Button href={routes.training}>Explore training</Button>
        ) : (
          <TopicButton topic={name}>Talk to an engineer</TopicButton>
        )}
      </DarkBand>
      {page.follow && <FollowBand name={name} />}
      <ResourcesSupport page={href} />
      <SalesCta />
    </>
  );
}
