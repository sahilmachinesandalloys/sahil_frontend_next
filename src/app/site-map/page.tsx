import type { Metadata } from "next";
import Link from "next/link";
import { FoldList } from "@/components/sections/fold-list";
import { LinkFinder } from "@/components/sections/link-finder";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { Icon } from "@/components/ui/icon";
import { TextLink } from "@/components/ui/text-link";
import { allPages, siteSections } from "@/data/site-map";
import { catalogue, modelsIn } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

const summary = "Find a machine, explore an application or go straight to a service.";

export const metadata: Metadata = {
  title: "Site map",
  description: summary,
  alternates: { canonical: routes.siteMap },
};

/** Categories, families and models of a division. */
function DivisionTree({ id, href }: { id: string; href: string }) {
  return (
    <>
      <TextLink href={href}>View division</TextLink>
      {catalogue.categories
        .filter(({ divisionId }) => divisionId === id)
        .map((category) => (
          <div key={category.id}>
            <h4 className="mb-3 mt-[22px] text-xl font-bold leading-[1.22] tracking-[-0.031em] md:text-[23.4px] md:leading-[1.22]">
              <Link href={category.href} className="hover:text-brand-dark">
                {category.name}
              </Link>
            </h4>
            {catalogue.families
              .filter(({ categoryId }) => categoryId === category.id)
              .map((family) => (
                <div key={family.id} className="mb-3.5">
                  <TextLink href={family.href}>{family.name}</TextLink>
                  <ul className="mt-[5px] flex flex-wrap gap-2 md:gap-3">
                    {modelsIn(family.id).map((model) => (
                      <li key={model.id}>
                        <Link
                          href={model.href}
                          className="block rounded-sm border border-[#dedfdd] bg-white px-3 py-2 text-[14px] leading-[1.55] transition-colors hover:border-brand hover:text-brand-dark"
                        >
                          {model.code}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        ))}
    </>
  );
}

export default function SiteMapPage() {
  return (
    <>
      <PageHero
        eyebrow="Sahil Machines"
        title={["Site map"]}
        text={summary}
        tone="paper"
        photo="half"
        actions={
          <TextLink href={routes.home} className="-mt-3.5">
            Back to home
          </TextLink>
        }
      >
        <ul className="grid gap-1 md:min-h-[208px] md:content-center md:gap-2">
          {[
            { label: "Machines", href: routes.machines },
            { label: "Academy", href: routes.academy },
            { label: "Service", href: routes.care },
          ].map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="group flex min-h-11 items-center justify-between rounded-card border-l-4 border-[#d74410] bg-[#eaf3f6] px-3 text-sm font-bold tracking-[-0.014em] transition-colors hover:text-brand-dark md:min-h-10"
              >
                {label}
                <Icon name="arrowRight" className="transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      <LinkFinder
        eyebrow="Explore"
        title="Jump to any site section"
        placeholder="Search the public navigation"
        links={allPages}
      />

      <section className="section-y">
        <div className="wrap">
          <FoldList
            title="Browse the website"
            columns
            items={siteSections.map(({ title, links }) => ({
              title,
              content: (
                <ul>
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="group flex min-h-[50px] items-center justify-between gap-4 border-b border-[#dedfdd] px-2.5 py-2 tracking-[-0.02em] transition-colors hover:text-brand-dark"
                      >
                        {label}
                        <Icon
                          name="arrowRight"
                          className="size-4 shrink-0 text-brand transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              ),
            }))}
          />
        </div>
      </section>
      <section className="section-y bg-mist">
        <div className="wrap">
          <FoldList
            title="All machine models"
            items={catalogue.divisions.map((division) => ({
              title: division.name,
              content: <DivisionTree id={division.id} href={division.href} />,
            }))}
          >
            <TextLink href={routes.accessories} className="mt-3.5">
              Automation & Accessories
            </TextLink>
          </FoldList>
        </div>
      </section>

      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
