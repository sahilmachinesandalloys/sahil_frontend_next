import type { Metadata } from "next";
import { ProductPortfolio } from "@/components/partners/product-portfolio";
import { ScrollButton } from "@/components/resources/scroll-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DarkBand } from "@/components/sections/dark-band";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { JumpTo } from "@/components/sections/jump-to";
import { NumberedCards } from "@/components/sections/numbered-cards";
import { PageHero } from "@/components/sections/page-hero";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepColumns } from "@/components/sections/step-columns";
import { StepNav } from "@/components/sections/step-nav";
import { TileStrip } from "@/components/sections/tile-strip";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { partnerPages, partnerSteps } from "@/data/partners";
import { catalogue } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Collaborate with Sahil Machines as a dealer, supplier or technology partner and develop long-term industrial relationships.",
  alternates: { canonical: routes.partners },
};

const heroTiles = [
  { title: "Dealer network", href: routes.dealers, image: "/images/markets/cargo-ship.jpg" },
  { title: "Supply parts", href: routes.vendorRegistration, image: "/images/industries/automotive.jpg" },
  { title: "Technology", href: routes.collaboration, image: "/images/company/vision.jpg" },
];

const choices = [
  { label: "Represent Sahil", href: routes.dealers, image: "/images/menu/plant.jpg", cover: true },
  { label: "Supply components", href: routes.vendorRegistration, image: "/images/menu/gear.jpg", cover: true },
  { label: "Develop a process", href: routes.collaboration, image: "/images/menu/boring.jpg", cover: true },
];

const reasons = [
  { label: "Manufacturing in India", href: routes.manufacturing },
  { label: "Engineering and development", href: routes.research },
  { label: "Machine customisation", href: routes.customisation },
];

const resources = [
  { label: "Company", href: routes.company },
  { label: "Products", href: routes.products },
  { label: "Global Markets", href: routes.globalMarkets },
  { label: "Solutions", href: routes.solutions },
];

const jumpLinks = [
  ...partnerPages.map(({ title, href }) => ({ label: title, href })),
  { label: "Manufacturing", href: routes.manufacturing },
  { label: "Research & Development", href: routes.research },
  { label: "Customized Machine Tool Solutions", href: routes.customisation },
  ...catalogue.divisions.map(({ name, href }) => ({ label: name, href })),
  { label: "Sahil Machines", href: routes.company },
  { label: "Products & Technologies", href: routes.products },
  { label: "Global Markets", href: routes.globalMarkets },
  { label: "Machining solutions", href: routes.solutions },
];

export default function PartnersPage() {
  return (
    <>
      <Breadcrumbs current={{ label: "Partner With Us", href: routes.partners }} />
      <PageHero
        eyebrow="Building Partnerships. Creating Opportunities."
        title={["Partner With Us"]}
        text="Collaborate with Sahil Machines to develop long-term industrial relationships, expand global business opportunities and contribute to manufacturing excellence."
        tone="ocean"
        actions={
          <>
            <ScrollButton section="opportunities" look="orange">
              Explore opportunities
            </ScrollButton>
            <Button href={routes.collaborationEnquiry} variant="ghost">
              Partnership enquiry
            </Button>
          </>
        }
      >
        <HeroTiles tiles={heroTiles} layout="lead" />
      </PageHero>

      <TileStrip eyebrow="Explore" title="Choose a partnership" items={choices} size="tall" />
      <StepNav
        tone="green"
        items={[
          { label: "Build with an Indian machine tool OEM.", section: "why" },
          { label: "Our manufacturing portfolio", section: "portfolio" },
          { label: "Partnership process", section: "process" },
          { label: "Relevant resources", section: "resources" },
        ]}
      />

      <section id="opportunities" className="section-y scroll-mt-24">
        <div className="wrap">
          <SectionHeading size="title" bar title="Explore partnership opportunities" className="mb-4" />
          <NumberedCards cards={partnerPages} />
        </div>
      </section>

      <section id="why" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading
            size="title"
            eyebrow="Why Sahil Machines"
            title="Build with an Indian machine tool OEM."
            className="mb-4"
          />
          <RowLinks compact links={reasons} />
        </div>
      </section>

      <ProductPortfolio title="Our manufacturing portfolio" />

      <section id="process" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" bar title="Partnership process" className="mb-4" />
          <StepColumns steps={partnerSteps} />
        </div>
      </section>

      <section id="resources" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" bar title="Relevant resources" className="mb-4" />
          <RowLinks compact links={resources} />
        </div>
      </section>

      <JumpTo label="Partnership" links={jumpLinks} />
      <DarkBand accent title="Let’s build a partnership." text="Find the opportunity that matches your capabilities.">
        <ScrollButton section="opportunities" look="orange">
          Explore opportunities
        </ScrollButton>
      </DarkBand>
      <SalesCta />
    </>
  );
}
