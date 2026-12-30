import type { Metadata } from "next";
import { MachineChoice } from "@/components/care/machine-choice";
import { CareRequestButton } from "@/components/care/care-request";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DarkBand } from "@/components/sections/dark-band";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { JumpTo } from "@/components/sections/jump-to";
import { LinkCards } from "@/components/sections/link-cards";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepNav } from "@/components/sections/step-nav";
import { TileStrip } from "@/components/sections/tile-strip";
import { TopicBar } from "@/components/sections/topic-bar";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { careGroups, careService } from "@/data/care";
import { catalogue, getFamily } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "CARE",
  description:
    "Plan an installation, find a spare part or get technical support for a machine supplied by Sahil Machines.",
  alternates: { canonical: routes.care },
};

const heroTiles = [
  {
    label: "Technical service",
    title: "Report a fault",
    href: routes.technicalSupport,
    image: "/images/menu/boring.jpg",
  },
  { title: "Find spares", href: routes.spareParts, image: "/images/products/accessories.jpg" },
  { title: "Maintenance", href: routes.preventiveMaintenance, image: "/images/menu/shaft.jpg" },
];

const quickLinks = [
  { label: "Service request", href: routes.serviceRequest, image: "/images/menu/machine.jpg", cover: true },
  { label: "Identify a spare", href: routes.spareParts, image: "/images/menu/gear.jpg", cover: true },
  { label: "Plan maintenance", href: routes.preventiveMaintenance, image: "/images/menu/boring.jpg", cover: true },
  { label: "Arrange training", href: routes.training, image: "/images/menu/plant.jpg", cover: true },
];

/** Most used services first. */
const serviceLinks = [
  routes.technicalSupport,
  routes.spareParts,
  routes.preventiveMaintenance,
  routes.installation,
  routes.remoteSupport,
  routes.warranty,
  routes.maintenance,
  routes.calibration,
  routes.training,
  routes.appSupport,
].map((href) => ({ href, label: careService(href).name }));

const machineGroups = catalogue.divisions
  .map((division) => ({
    name: division.name,
    models: catalogue.models
      .filter((model) => model.divisionId === division.id)
      .map(({ code, familyId }) => ({ code, family: getFamily(familyId).name })),
  }))
  .filter(({ models }) => models.length);

export default function CarePage() {
  return (
    <>
      <TopicBar topic="Service & spare parts">
        <TextLink href={routes.serviceRequest}>Track a sample request</TextLink>
      </TopicBar>
      <Breadcrumbs current={{ label: "CARE", href: routes.care }} />
      <PageHero
        eyebrow="Sahil Machines / Customer support"
        title={["CARE"]}
        text="Plan an installation, find a spare part or get technical support for a machine supplied by Sahil Machines."
        tone="royal"
        photo="half"
        actions={
          <>
            <Button href={routes.technicalSupport} className="max-md:px-3.5! max-md:text-[13px]!">
              Technical support
            </Button>
            <Button href={routes.spareParts} variant="ghost">
              Spare parts
            </Button>
          </>
        }
      >
        <HeroTiles tiles={heroTiles} layout="lead" low plain />
      </PageHero>

      <TileStrip eyebrow="Quick access" title="How can we help with your machine?" items={quickLinks} size="slim" />
      <StepNav tone="blue" items={careGroups.map(({ title, section }) => ({ label: title, section }))} />
      <MachineChoice groups={machineGroups} />

      {careGroups.map(({ title, section, services }, i) => (
        <section key={section} id={section} className={cn("section-y", i % 2 === 0 && "bg-sand")}>
          <div className="wrap">
            <SectionHeading size="title" eyebrow={`CARE / 0${i + 1}`} title={title} className="mb-4" />
            <LinkCards
              columns={services.length === 2 ? 2 : 4}
              cards={services.map((href) => ({ href, label: careService(href).name, text: careService(href).text }))}
            />
          </div>
        </section>
      ))}

      <JumpTo label="Service" links={serviceLinks} />
      <DarkBand
        accent
        title="Have your machine plate handy"
        text="Keep the model, serial number and installation location nearby. Support is subject to your machine records and contract."
      >
        <CareRequestButton service="Service & Technical Support" action="Request technical support" />
        <Button href={routes.contact} variant="ghost">
          Contact us
        </Button>
      </DarkBand>
      <ResourcesSupport page={routes.care} />
      <SalesCta />
    </>
  );
}
