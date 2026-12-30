import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PhotoTiles } from "@/components/sections/photo-tiles";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { WorkpieceFinder } from "@/components/tools/workpiece-finder";
import { Eyebrow } from "@/components/ui/eyebrow";
import { workpieces } from "@/data/workpieces";
import { catalogue, getCategory, getSpecs, toolModels } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Find a machine for your part",
  description: "Choose a workpiece and an operation, enter the dimensions and see which Sahil machines reach them.",
  alternates: { canonical: routes.findByWorkpiece },
};

const firstFamilies = workpieces[0].operations[0].families;
const startSpecs = Object.fromEntries(
  toolModels
    .filter(({ familyId }) => firstFamilies.includes(familyId))
    .map(({ id }) => [id, getSpecs(id).map(({ label, value }) => [label, value])]),
);

const operations = [
  { label: "Vertical turning", href: getCategory("c0-0").href, image: "/images/menu/ring.jpg", cover: true },
  { label: "Gantry milling", href: getCategory("c1-1").href, image: "/images/machines/bg-70.jpg", cover: true },
  { label: "Boring", href: getCategory("c2-0").href, image: "/images/menu/boring.jpg", cover: true },
];

export default function FindByWorkpiecePage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Machines", href: routes.machines }]}
        current={{ label: "Application selector", href: routes.findByWorkpiece }}
      />
      <div className="wrap pb-10 md:pb-[90px]">
        <div className="pb-[17px] pt-4">
          <Eyebrow className="text-[11.5px]">Application engineering</Eyebrow>
          <h1 className="mb-1 mt-3 overflow-hidden pb-1 text-[32px] font-bold leading-[1.06] tracking-[-0.045em] md:text-[clamp(32px,2.95vw,52px)] md:leading-[1.06]">
            <span className="block origin-bottom-left text-balance motion-safe:animate-line-up">
              Find a machine for your part.
            </span>
          </h1>
          <p className="max-w-[895px] leading-[1.61] text-[#555958]">
            Choose a workpiece, then an operation. Enter the loaded dimensions to narrow the list. Engineering confirms
            the final fit.
          </p>
        </div>
        <Suspense fallback={<div className="min-h-screen" />}>
          <WorkpieceFinder
            models={toolModels}
            families={catalogue.families.map(({ id, name, href }) => ({ id, name, href }))}
            startSpecs={startSpecs}
          />
        </Suspense>
        <div className="mt-[25px]">
          <PhotoTiles plain items={operations} />
        </div>
      </div>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
