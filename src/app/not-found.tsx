import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JumpList } from "@/components/sections/jump-list";
import { PageHero } from "@/components/sections/page-hero";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { ModelStrip } from "@/components/tools/model-strip";
import { SearchPageLink } from "@/components/tools/search-box";
import { toolModels } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** Shown for every address that does not exist. */
export default function NotFound() {
  return (
    <>
      <Breadcrumbs current={{ label: "Page not found", href: routes.home }} />
      <PageHero
        eyebrow="Error 404"
        title={["Page not found"]}
        text="Search for a machine or use one of these links to continue."
        tone="dusk"
        photo="half"
      >
        <JumpList
          links={[
            { label: "Homepage", href: routes.home },
            { label: "Machines", href: routes.machines },
          ]}
        />
      </PageHero>
      <ModelStrip title="Find a machine instead" models={toolModels} />
      <section className="section-y">
        <div className="wrap grid gap-[26px]">
          <SearchPageLink />
          <RowLinks
            compact
            links={[
              { label: "Product range", href: routes.machines },
              { label: "CARE", href: routes.care },
              { label: "Contact us", href: routes.contact },
              { label: "Sitemap", href: routes.siteMap },
            ]}
          />
        </div>
      </section>
      <SalesCta />
    </>
  );
}
