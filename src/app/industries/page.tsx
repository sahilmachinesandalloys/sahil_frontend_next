import type { Metadata } from "next";
import { IndustryExplorer } from "@/components/industry/industry-explorer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SalesCta } from "@/components/sections/sales-cta";
import { DarkBand } from "@/components/sections/dark-band";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { JumpTo } from "@/components/sections/jump-to";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { TopicBar } from "@/components/sections/topic-bar";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { industries, industryCards, industryGroups } from "@/lib/industries";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Find CNC machines by industry and workpiece: railways, automotive, energy, oil and gas, mining, heavy equipment and more.",
  alternates: { canonical: routes.industries },
};

const heroTiles = [
  { title: "Railways", href: routes.railways, image: "/images/industries/railways.jpg" },
  { title: "Mining", href: "/industries/mining-and-earthmoving/", image: "/images/industries/mining.jpg" },
  { title: "Energy", href: "/industries/renewable-energy/", image: "/images/industries/energy.jpg" },
];

/** The industries of the banner come first in the list. */
const featured = heroTiles.map((tile) => tile.href);
const jumpLinks = [
  ...industries
    .filter((item) => featured.includes(item.href))
    .sort((a, b) => featured.indexOf(a.href) - featured.indexOf(b.href)),
  ...industries.filter((item) => !featured.includes(item.href)),
].map(({ name, href }) => ({ label: `${name} · Workpieces`, href }));

export default function IndustriesPage() {
  return (
    <>
      <TopicBar topic="Application engineering">
        <TextLink href={routes.findByWorkpiece}>Choose by workpiece</TextLink>
      </TopicBar>
      <Breadcrumbs current={{ label: "Industries", href: routes.industries }} />
      <PageHero
        eyebrow="Machining by application"
        title={["Industries"]}
        text="Start with the part you make. Find the operations, machine families and engineering questions that shape your choice."
        tone="indigo"
        photo="half"
        actions={
          <Button href={routes.solutions} variant="ghost">
            Explore solutions
          </Button>
        }
      >
        <HeroTiles tiles={heroTiles} />
      </PageHero>

      <section className="section-y">
        <div className="wrap">
          <SectionHeading title="Find your industry" bar className="mb-4" />
          <IndustryExplorer industries={industryCards()} groups={industryGroups} />
        </div>
      </section>

      <JumpTo label="Industry" links={jumpLinks} />
      <DarkBand
        title="Working on a different component?"
        text="Tell our engineers about the material, drawing dimensions and target production rate."
      >
        <Button href={routes.engineeringEnquiry}>Engineering Enquiry</Button>
      </DarkBand>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
