import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ModelSearch } from "@/components/product/model-search";
import { Credentials } from "@/components/sections/credentials";
import { CtaBand } from "@/components/sections/cta-band";
import { HelpCards } from "@/components/sections/help-cards";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { ImageCardGrid } from "@/components/sections/image-card-grid";
import { JumpTo } from "@/components/sections/jump-to";
import { PageHero } from "@/components/sections/page-hero";
import { TileStrip } from "@/components/sections/tile-strip";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { beyondMachines, portfolio, productTiles, waysToExplore } from "@/data/products";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Products & Technologies",
  description:
    "CNC machines, automation and accessories from Sahil Machines. Compare machines by operation and capacity, or equip an existing one.",
  alternates: { canonical: routes.products },
};

const jumpLinks = [
  { label: "Machines", href: routes.machines },
  { label: "Automation & Accessories", href: routes.accessories },
  { label: "Find a machine for your part", href: routes.findByWorkpiece },
  { label: "Catalogues & Brochures", href: routes.catalogues },
];

export default function ProductsPage() {
  return (
    <>
      <Breadcrumbs current={{ label: "Products", href: routes.products }} />
      <PageHero
        eyebrow="Manufacturing excellence since 1965"
        title={["Products &", "Technologies"]}
        lead="Choose a machine or equip an existing one."
        text="Compare machines by operation and capacity, or check tooling, automation and accessories for your setup."
        actions={
          <>
            <Button href={routes.machines} className="max-md:px-3.5! max-md:text-[13px]!">
              View the range
            </Button>
            <Button href={routes.quote} variant="ghost" className="max-md:px-3! max-md:text-[13px]!">
              Request quotation
            </Button>
          </>
        }
      >
        <HeroTiles tiles={productTiles} />
      </PageHero>

      <TileStrip eyebrow="Explore" title="Choose how to explore" items={waysToExplore} />

      <section className="section-y">
        <div className="wrap">
          <SectionHeading title="Our product portfolio" bar className="mb-4" />
          <RevealGroup className="grid gap-3 md:grid-cols-2 md:gap-8">
            {portfolio.map((item) => (
              <RevealItem key={item.title} from="tilt">
                <Link
                  href={item.href}
                  className="group grid h-full grid-cols-[1fr_1.06fr] items-center gap-2 rounded-card border border-[#cedde2] bg-sand p-5 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card md:p-[clamp(20px,1.15vw,24px)] md:min-h-[min(16.38vw,289px)] md:pl-[2.6vw]"
                >
                  <div>
                    <h3 className="text-[clamp(20px,1.81vw,32px)] font-bold leading-[1.22] tracking-[-0.031em] group-hover:text-brand-dark">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 leading-[1.61] text-body max-md:text-[15px] md:mt-3.5">{item.text}</p>
                    <span className="mt-3 block py-1.5 text-[0.9rem] font-bold leading-[1.32] tracking-[-0.015em] text-brand-dark md:mt-[19px] md:text-[0.96rem]">
                      {item.cta}
                    </span>
                  </div>
                  <span className="relative block aspect-[331/247]">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 20vw, 40vw"
                      className="rounded-lg object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="wrap">
          <SectionHeading title="Beyond machines" bar className="mb-4" />
          <ImageCardGrid cards={beyondMachines} />
        </div>
      </section>

      <section className="section-y">
        <div className="wrap">
          <SectionHeading title="Find your ideal machine" bar className="mb-4" />
          <ModelSearch
            label="Search products"
            placeholder="Search CNC VTL 2000, ATC or a machine family"
            clearable
            withAccessories
            className="z-10 mb-[26px] [&_input]:min-h-[59px]"
          />
          <HelpCards />
        </div>
      </section>

      <Credentials />
      <JumpTo label="Explore products" links={jumpLinks} />
      <ResourcesSupport />
      <CtaBand />
    </>
  );
}
