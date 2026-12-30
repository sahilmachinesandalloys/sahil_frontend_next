import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { MachineComparison } from "@/components/tools/machine-comparison";
import { getSpecs, toolModels } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

const title = "Compare machines";

export const metadata: Metadata = {
  title,
  description: "Compare the catalogue specifications of any two Sahil machines side by side.",
  alternates: { canonical: routes.compare },
};

const startSpecs = Object.fromEntries(
  toolModels.slice(0, 2).map(({ id }) => [id, getSpecs(id).map(({ label, value }) => [label, value])]),
);

export default function CompareMachinesPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Products", href: routes.products }]}
        current={{ label: title, href: routes.compare }}
      />
      <PageHero
        eyebrow="Machine planning"
        title={[title]}
        text="Check three key dimensions first. Open the full comparison to carry your pair into the detailed table."
        tone="frost"
      />
      <Suspense fallback={<div className="min-h-screen" />}>
        <MachineComparison models={toolModels} startSpecs={startSpecs} />
      </Suspense>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
