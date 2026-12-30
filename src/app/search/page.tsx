import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { SiteSearch } from "@/components/tools/site-search";
import { toolModels } from "@/lib/catalogue";
import { routes } from "@/lib/routes";
import { siteEntries } from "@/lib/site-entries";

export const metadata: Metadata = {
  title: "Search",
  description: "Find a model by code or search by machine type, industry or support need.",
  alternates: { canonical: routes.search },
};

export default function SearchPage() {
  return (
    <>
      <Breadcrumbs current={{ label: "Search Sahil Machines", href: routes.search }} />
      <SiteSearch models={toolModels} entries={siteEntries} />
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
