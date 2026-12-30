import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AccessoryCard } from "@/components/accessory/accessory-card";
import { AccessoryHero } from "@/components/accessory/accessory-hero";
import { FitCheck } from "@/components/accessory/fit-check";
import { themeOf } from "@/components/accessory/themes";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionNav } from "@/components/layout/section-nav";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { ProjectNotes } from "@/components/sections/project-notes";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { accessories, listingOf, relatedTo } from "@/lib/accessories";
import { slugOf, toolModels } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ accessory: string }> };

export const generateStaticParams = () => accessories.map(({ href }) => ({ accessory: slugOf(href) }));

const find = async (params: Props["params"]) => {
  const { accessory } = await params;
  return accessories.find(({ href }) => slugOf(href) === accessory);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const accessory = await find(params);
  if (!accessory) return {};
  return { title: accessory.name, description: accessory.description, alternates: { canonical: accessory.href } };
}

export default async function AccessoryPage({ params }: Props) {
  const accessory = await find(params);
  if (!accessory) notFound();

  const { name, group, href, include, features } = accessory;
  const context = `${group} · ${name}`;
  const related = relatedTo(accessory);

  return (
    <>
      <Breadcrumbs
        parents={[
          { label: "Products", href: routes.products },
          { label: "Automation & Accessories", href: routes.accessories },
        ]}
        current={{ label: name, href }}
      />
      <AccessoryHero accessory={accessory} />
      <SectionNav
        light
        items={[
          { label: "Resources", section: "resources" },
          { label: "Enquiry", section: "enquiry" },
        ]}
      />
      <FitCheck
        context={context}
        name={name}
        include={include}
        theme={themeOf(group)}
        models={toolModels.map(({ id, code, family, image }) => ({ id, code, family, image }))}
      />
      <ProjectNotes
        slim
        eyebrow="Compatibility"
        title="Add interface details"
        fields={[
          { name: "Machine interface", hint: include },
          { name: "Control", hint: "Available axes, signals or controller" },
          { name: "Workpiece", hint: "Space or clearance required" },
        ]}
        subject={context}
        enquiryHref={routes.engineeringEnquiry}
      />

      <section className="section-y bg-[#f0f5f8]">
        <div className="wrap">
          <SectionHeading bar title="Product features" className="mb-4" />
          <RevealGroup className="grid md:grid-cols-3 md:gap-8">
            {features.map((feature) => (
              <RevealItem
                key={feature}
                className="flex min-h-[65px] items-center gap-3.5 font-bold leading-[1.55] tracking-[-0.012em]"
              >
                <Icon name="check" className="size-5 shrink-0 text-brand" />
                {feature}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-y">
          <div className="wrap">
            <SectionHeading bar title="Related accessories" align="center" className="mb-4">
              <TextLink href={routes.accessories}>Explore All Accessories</TextLink>
            </SectionHeading>
            <RevealGroup className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <RevealItem key={item.href}>
                  <AccessoryCard accessory={listingOf(item)} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <section id="resources" className="section-y scroll-mt-20">
        <div className="wrap">
          <SectionHeading bar title="Resources & support" className="mb-4" />
          <div className="flex flex-wrap gap-2.5">
            <Button href={routes.care} variant="outline" className="border-charcoal!">
              CARE & Service
            </Button>
            <EnquiryButton
              kind="engineering"
              variant="primary"
              label="Request technical information"
              context={context}
            />
          </div>
        </div>
      </section>

      <ResourcesSupport />
      <div id="enquiry">
        <CtaBand
          title="Discuss your machine setup."
          actions={
            <>
              <EnquiryButton variant="primary" label="Request quotation" context={context} />
              <Button href={routes.accessories} variant="ghost">
                Explore All Accessories
              </Button>
            </>
          }
        />
      </div>
    </>
  );
}
