import type { Metadata } from "next";
import { DestinationPhoto } from "@/components/company/destination-photo";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MarketCards } from "@/components/markets/market-cards";
import { MarketClosing } from "@/components/markets/market-closing";
import { MarketSection } from "@/components/markets/market-section";
import { JumpTo } from "@/components/sections/jump-to";
import { PageHero } from "@/components/sections/page-hero";
import { RowLinks } from "@/components/sections/row-links";
import { StepCards } from "@/components/sections/step-cards";
import { StepNav } from "@/components/sections/step-nav";
import { TileStrip } from "@/components/sections/tile-strip";
import { Button } from "@/components/ui/button";
import { countries } from "@/data/countries";
import { deliverySteps } from "@/lib/markets";
import { routes } from "@/lib/routes";

const title = "Indian engineering. International opportunities.";
const summary = "Explore SURAJ machine tools by destination, machine family or the part you need to make.";

const areas = [
  {
    title: "Countries",
    text: "Choose a destination to plan installation, delivery and service from India.",
    href: routes.marketCountries,
    image: "/images/home/plant.jpg",
  },
  {
    title: "Machine Markets",
    text: "Explore machining operations and the models available for engineering review.",
    href: routes.machineMarkets,
    image: "/images/home/process-integration.jpg",
  },
  {
    title: "Industries & Applications",
    text: "Start with a component and identify the operations it requires.",
    href: routes.industryMarkets,
    image: "/images/home/gear-turning.jpg",
  },
];

export const metadata: Metadata = {
  title: "Global Markets",
  description: summary,
  alternates: { canonical: routes.globalMarkets },
};

export default function GlobalMarketsPage() {
  return (
    <>
      <Breadcrumbs current={{ label: title, href: routes.globalMarkets }} />
      <PageHero
        eyebrow="Global Markets"
        title={["Indian engineering.", "International opportunities."]}
        text={summary}
        tone="sea"
        photo="half"
        small
        actions={
          <>
            <Button href={routes.marketCountries} className="max-md:px-3.5! max-md:text-[13px]!">
              Explore countries
            </Button>
            <TopicButton topic="International enquiry" variant="outline" className="border-ink! bg-transparent!">
              International enquiry
            </TopicButton>
          </>
        }
      >
        <DestinationPhoto large image="/images/markets/project-site.jpg" countries={countries} />
      </PageHero>

      <TileStrip
        eyebrow="Explore"
        title="Start an international project"
        size="tall"
        items={[
          { label: "Choose a country", href: routes.marketCountries, image: "/images/home/plant.jpg", cover: true },
          {
            label: "Choose a machine first",
            href: routes.machineMarkets,
            image: "/images/home/workpiece-plates.webp",
          },
          {
            label: "Compare industries",
            href: routes.industryMarkets,
            image: "/images/home/gear-turning.jpg",
            cover: true,
          },
        ]}
      />
      <StepNav
        tone="green"
        items={[
          { label: "Where would you like to start?", section: "start" },
          { label: "Plan the journey from factory to floor.", section: "journey" },
          { label: "Engineering resources", section: "resources" },
        ]}
      />

      <MarketSection id="start" title="Where would you like to start?">
        <MarketCards cards={areas.map((area, i) => ({ ...area, label: `0${i + 1}` }))} />
      </MarketSection>
      <MarketSection
        id="journey"
        eyebrow="Export planning"
        title="Plan the journey from factory to floor."
        link={{ label: "Installation & commissioning", href: routes.installation }}
        sand
      >
        <StepCards steps={deliverySteps} />
      </MarketSection>
      <MarketSection id="resources" title="Engineering resources">
        <RowLinks
          links={[
            { label: "Explore the full product range", href: routes.products },
            { label: "Machine catalogues", href: routes.catalogues },
            { label: "Partnership opportunities", href: routes.partners },
          ]}
        />
      </MarketSection>

      <JumpTo
        label="Market"
        links={[
          ...areas.map(({ title, href }) => ({ label: title, href })),
          { label: "Installation & Commissioning", href: routes.installation },
          { label: "Products & Technologies", href: routes.products },
          { label: "Catalogues & Brochures", href: routes.catalogues },
          { label: "Partner With Us", href: routes.partners },
        ]}
      />
      <MarketClosing topic="International enquiry" follow />
    </>
  );
}
