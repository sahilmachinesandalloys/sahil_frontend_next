import type { Metadata } from "next";
import { AccessoryCatalogue } from "@/components/accessory/accessory-catalogue";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBand } from "@/components/sections/cta-band";
import { HeroTiles } from "@/components/sections/hero-tiles";
import { LinkFinder } from "@/components/sections/link-finder";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { accessories, accessoryGroups, listingOf } from "@/lib/accessories";
import { accessoryHref, routes } from "@/lib/routes";

const title = "Automation & Accessories";
const summary = "Find an attachment, workholding system or machine upgrade by its name or function.";

export const metadata: Metadata = {
  title,
  description: summary,
  alternates: { canonical: routes.accessories },
};

const tile = (label: string, name: string) => ({
  title: label,
  href: accessoryHref(name),
  image: accessories.find((item) => item.name === name)!.photo,
});

export default function AccessoriesPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Products", href: routes.products }]}
        current={{ label: title, href: routes.accessories }}
      />
      <PageHero
        eyebrow="SURAJ technologies"
        title={["Automation &", "Accessories"]}
        text={summary}
        tone="warm"
        photo="half"
        actions={
          <>
            <Button href="#catalogue" className="max-md:px-3.5! max-md:text-[13px]!">
              Explore Accessories
            </Button>
            <EnquiryButton
              variant="outline"
              label="Request quotation"
              className="border-ink! bg-transparent! max-md:px-3! max-md:text-[13px]!"
              context={title}
            />
          </>
        }
      >
        <HeroTiles
          plain
          layout="lead"
          tiles={[
            tile("Tool changing", "Automatic Tool Changer"),
            tile("Rotary axes", "4th Axis Rotary Table"),
            tile("Workpiece probes", "Workpiece Probe"),
          ]}
        />
      </PageHero>

      <LinkFinder
        eyebrow={`${accessories.length} accessories`}
        title="Choose the attachment by task"
        placeholder="Search by accessory or group"
        links={accessories.map(({ name, group, aliases, href }) => ({
          label: name,
          group,
          href,
          words: aliases.join(" "),
        }))}
      />

      <AccessoryCatalogue accessories={accessories.map(listingOf)} groups={accessoryGroups} />

      <section className="section-y">
        <div className="wrap">
          <SectionHeading bar title="Engineering & lifecycle support" />
          <p className="mb-5 mt-[15px] max-w-[772px] text-base leading-[1.61] text-[#555958] md:text-[17px] md:leading-[1.61]">
            For an upgrade, include your machine model, control and intended operation. Engineering can review the
            interface and available space.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <EnquiryButton kind="engineering" variant="primary" label="Ask Engineering" context={title} />
            <TextLink href={routes.care}>CARE & Service</TextLink>
          </div>
        </div>
      </section>

      <ResourcesSupport />
      <CtaBand
        title="Discuss your machine setup."
        actions={
          <>
            <EnquiryButton variant="primary" label="Request quotation" context={title} />
            <Button href={routes.machines} variant="ghost">
              Explore Machines
            </Button>
          </>
        }
      />
    </>
  );
}
