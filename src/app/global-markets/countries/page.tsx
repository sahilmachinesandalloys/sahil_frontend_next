import type { Metadata } from "next";
import { TopicButton } from "@/components/enquiry/topic-button";
import { MarketHub } from "@/components/markets/market-hub";
import { CaptionPhoto } from "@/components/sections/caption-photo";
import { PageHero } from "@/components/sections/page-hero";
import { countries } from "@/data/countries";
import { countryCards } from "@/lib/markets";
import { routes } from "@/lib/routes";

const summary = "Choose a destination to plan installation, delivery and service from India.";

export const metadata: Metadata = {
  title: "Countries",
  description: summary,
  alternates: { canonical: routes.marketCountries },
};

export default function CountriesPage() {
  return (
    <MarketHub
      name="Countries"
      href={routes.marketCountries}
      explorer={{
        cards: countryCards,
        links: countries,
        placeholder: "Country or region",
        groupLabel: "Region",
        groups: [...new Set(countryCards.map(({ group }) => group))],
        unit: "countries",
      }}
      note="Countries are destinations for project enquiries. Delivery, installation and local service arrangements require individual confirmation."
      jump={{
        label: "Destination",
        links: countryCards.map(({ title, group, href }) => ({ label: `${title} · ${group}`, href })),
      }}
    >
      <PageHero
        eyebrow="Global Markets"
        title={["Countries"]}
        text={summary}
        tone="sea"
        photo="half"
        stretch
        actions={<TopicButton topic="International enquiry">International enquiry</TopicButton>}
      >
        <CaptionPhoto
          image="/images/markets/cargo-ship.jpg"
          label="Project destinations"
          caption={`${countries.length} countries`}
          tone="green"
          className="md:min-h-[200px]!"
        />
      </PageHero>
    </MarketHub>
  );
}
