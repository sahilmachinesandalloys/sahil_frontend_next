import type { Metadata } from "next";
import { TopicButton } from "@/components/enquiry/topic-button";
import { MarketHub } from "@/components/markets/market-hub";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { PageHero } from "@/components/sections/page-hero";
import { catalogue } from "@/lib/catalogue";
import { familyCards } from "@/lib/markets";
import { routes } from "@/lib/routes";

const summary = "Explore machining operations and the models available for engineering review.";
const links = familyCards.map(({ title, href }) => ({ label: title, href }));
const [, milling, boring] = catalogue.divisions;

export const metadata: Metadata = {
  title: "Machine Markets",
  description: summary,
  alternates: { canonical: routes.machineMarkets },
};

export default function MachineMarketsPage() {
  return (
    <MarketHub
      name="Machine Markets"
      href={routes.machineMarkets}
      explorer={{
        cards: familyCards,
        links,
        placeholder: "Family, model or operation",
        groupLabel: "Division",
        groups: catalogue.divisions.map(({ name }) => name),
        unit: "families",
      }}
      jump={{ label: "Machine family", links }}
    >
      <PageHero
        eyebrow="Global Markets"
        title={["Machine Markets"]}
        text={summary}
        tone="ocean"
        actions={<TopicButton topic="International enquiry">International enquiry</TopicButton>}
      >
        <HeroTiles
          layout="lead"
          plain
          low
          tiles={[
            {
              label: "Turning",
              title: "Vertical turning",
              href: links[0].href,
              image: "/images/home/hero-vertical-turning.jpg",
            },
            { title: "Milling", href: milling.href, image: "/images/machines/bg-70.jpg" },
            { title: "Boring", href: boring.href, image: "/images/home/thumb-application-engineering.jpg" },
          ]}
        />
      </PageHero>
    </MarketHub>
  );
}
