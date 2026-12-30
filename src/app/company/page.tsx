import type { Metadata } from "next";
import { CompanyFacts } from "@/components/company/company-facts";
import { WorksPhoto } from "@/components/company/works-photo";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DarkBand } from "@/components/sections/dark-band";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { JumpTo } from "@/components/sections/jump-to";
import { LinkColumns } from "@/components/sections/link-columns";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { StatsStrip } from "@/components/sections/stats-strip";
import { StepNav } from "@/components/sections/step-nav";
import { TileStrip } from "@/components/sections/tile-strip";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { companyStats } from "@/data/home";
import { navSections } from "@/data/navigation";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Sahil Machines builds SURAJ machine tools in Batala, Punjab. See the people, the works and the processes behind the machines since 1965.",
  alternates: { canonical: routes.company },
};

const heroTiles = [
  { label: "Batala, Punjab", title: "Manufacturing", href: routes.manufacturing, image: "/images/home/plant.jpg" },
  { title: "History", href: routes.history, image: "/images/machines/vtl-2000.jpg" },
  { title: "Quality", href: routes.quality, image: "/images/menu/boring.jpg" },
];

const tiles = [
  { label: "History", href: routes.history, image: "/images/menu/plant.jpg", cover: true },
  { label: "Manufacturing", href: routes.makeInIndia, image: "/images/menu/machine.jpg", cover: true },
  { label: "Quality", href: routes.quality, image: "/images/menu/boring.jpg", cover: true },
  { label: "Engineering", href: routes.research, image: "/images/menu/gear.jpg", cover: true },
];

/** The menu already lists every company page, so the boxes and the jump list are made from it. */
const notInBoxes: string[] = [routes.company, routes.makeInIndia];
const columns = navSections
  .find((section) => section.href === routes.company)!
  .groups.map(({ links }, i) => ({
    title: ["Corporate", "Capabilities", "Company information"][i],
    links: links.filter((link) => !notInBoxes.includes(link.href)),
  }));

const allLinks = columns.flatMap((column) => column.links);
const first: string[] = [routes.manufacturing, routes.history, routes.quality, routes.foundry, routes.research];
const jumpLinks = [
  ...first.map((href) => allLinks.find((link) => link.href === href)!),
  { label: "Industries", href: routes.industries },
  ...allLinks.filter((link) => !first.includes(link.href)),
];

const heroButton = "max-md:px-3.5! max-md:text-[13px]!";

export default function CompanyPage() {
  return (
    <>
      <Breadcrumbs current={{ label: "Sahil Machines", href: routes.company }} />
      <PageHero
        eyebrow="Make in India · Since 1965"
        title={["Sahil Machines"]}
        text="We build SURAJ machine tools in Batala, Punjab. Meet the people and explore the processes behind the machines."
        tone="navy"
        photo="half"
        actions={
          <>
            <Button href={routes.manufacturing} className={heroButton}>
              Explore manufacturing
            </Button>
            <Button href={routes.history} variant="ghost" className={heroButton}>
              Our history
            </Button>
            <Button href={routes.makeInIndia} variant="ghost" className={heroButton}>
              Make in India
            </Button>
          </>
        }
      >
        <div className="xl:-mr-[calc(var(--gutter)*0.79)]">
          <HeroTiles layout="lead" tiles={heroTiles} />
        </div>
      </PageHero>

      <StatsStrip stats={companyStats} label="Sahil Machines at a glance" />
      <TileStrip eyebrow="Explore" title="Inside Sahil Machines" items={tiles} />
      <StepNav
        warm
        items={[
          { label: "From casting to finished cut", section: "casting-to-cut" },
          { label: "Explore the company", section: "explore-company" },
        ]}
      />
      <CompanyFacts />

      <section id="casting-to-cut" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading
            size="title"
            eyebrow="Inside Sahil Machines"
            title="From casting to finished cut"
            className="mb-4"
          />
          <WorksPhoto
            image="/images/menu/turn.jpg"
            alt="Metal turning on a machine tool"
            caption="Made in India · SURAJ"
            title="What does the part demand?"
            text="A railway wheel and a gearbox housing call for different ways to hold, move and cut metal. Explore how the geometry of a part shapes the choice of machine."
          >
            <RowLinks
              compact
              links={[
                { label: "Foundry", href: routes.foundry },
                { label: "Research & Development", href: routes.research },
                { label: "Quality", href: routes.quality },
                { label: "Industries", href: routes.industries },
              ]}
            />
          </WorksPhoto>
        </div>
      </section>

      <section id="explore-company" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" title="Explore the company" bar className="mb-4" />
          <LinkColumns columns={columns} />
        </div>
      </section>

      <JumpTo label="Inside Sahil" links={jumpLinks} />
      <DarkBand
        accent
        title="Bring us your component"
        text="Tell our engineers what you need to machine, where it will run and how you will inspect it."
      >
        <Button href={routes.engineeringEnquiry} className="max-md:px-4! max-md:text-[13px]!">
          Engineering Enquiry
        </Button>
        <Button href={routes.products} variant="ghost">
          Explore products
        </Button>
      </DarkBand>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
