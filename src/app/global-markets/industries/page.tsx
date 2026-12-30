import type { Metadata } from "next";
import { TopicButton } from "@/components/enquiry/topic-button";
import { MarketHub } from "@/components/markets/market-hub";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { PageHero } from "@/components/sections/page-hero";
import { industryGroups } from "@/lib/industries";
import { industryCards, industryMarketHref } from "@/lib/markets";
import { routes } from "@/lib/routes";

const summary = "Start with a component and identify the operations it requires.";
const links = industryCards.map(({ title, href }) => ({ label: title, href }));
/** These come first in the quick links. */
const first = [
  "Heavy & Capital Equipment",
  "Oil & Gas",
  "Thermal & Hydropower",
  "Renewable Energy",
  "Pumps & Valves",
].map((name) => ({ label: name, href: industryMarketHref(name) }));

export const metadata: Metadata = {
  title: "Industries & Applications",
  description: summary,
  alternates: { canonical: routes.industryMarkets },
};

export default function IndustryMarketsPage() {
  return (
    <MarketHub
      name="Industries & Applications"
      href={routes.industryMarkets}
      explorer={{
        cards: industryCards,
        links: [...first, ...links.filter(({ href }) => !first.some((link) => link.href === href))],
        placeholder: "Industry or component",
        groupLabel: "Industry group",
        groups: [
          "Transportation & Mobility",
          "Infrastructure & Equipment",
          "Energy & Process",
          ...industryGroups,
        ].filter((group, i, all) => all.indexOf(group) === i),
        unit: "industries",
      }}
      jump={{ label: "Industry", links }}
    >
      <PageHero
        eyebrow="Global Markets"
        title={["Industries & Applications"]}
        text={summary}
        tone="ocean"
        photo="half"
        actions={<TopicButton topic="International enquiry">International enquiry</TopicButton>}
      >
        <div className="max-md:[&_a]:h-[140px]">
          <HeroTiles
            layout="lead"
            plain
            low
            tiles={[
              { title: "Oil & gas", href: industryMarketHref("Oil & Gas"), image: "/images/markets/refinery.jpg" },
              {
                title: "Marine",
                href: industryMarketHref("Marine & Shipbuilding"),
                image: "/images/markets/cargo-ship.jpg",
              },
              { title: "Railways", href: industryMarketHref("Railways"), image: "/images/industries/railways.jpg" },
            ]}
          />
        </div>
      </PageHero>
    </MarketHub>
  );
}
