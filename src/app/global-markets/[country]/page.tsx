import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MarketCards } from "@/components/markets/market-cards";
import { MarketClosing } from "@/components/markets/market-closing";
import { MarketSection } from "@/components/markets/market-section";
import { RouteStrip } from "@/components/markets/route-strip";
import { SiteEnquiry } from "@/components/markets/site-enquiry";
import { MachinePicker } from "@/components/product/machine-picker";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectNotes } from "@/components/sections/project-notes";
import { RowLinks } from "@/components/sections/row-links";
import { StepCards } from "@/components/sections/step-cards";
import { StepNav } from "@/components/sections/step-nav";
import { Button } from "@/components/ui/button";
import { countries } from "@/data/countries";
import { slugOf } from "@/lib/catalogue";
import { countryFamilyHref, deliverySteps, familyCard, findCountry, pickerFamilies, regionOf } from "@/lib/markets";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ country: string }> };

export const generateStaticParams = () => countries.map(({ href }) => ({ country: slugOf(href) }));

const textOf = (country: string) =>
  `Planning a machine installation in ${country}? Start with a component, then confirm the installation site and support requirements.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = findCountry((await params).country);
  if (!country) return notBuiltMetadata;
  const { label, href } = country;
  return { title: `CNC machines for ${label}`, description: textOf(label), alternates: { canonical: href } };
}

export default async function CountryPage({ params }: Props) {
  const { country: slug } = await params;
  const country = findCountry(slug);
  if (!country) return <NotBuilt path={["global-markets", slug]} />;

  const { label: name, href } = country;
  const group = country.group!;
  const region = regionOf(group);

  return (
    <>
      <Breadcrumbs
        parents={[
          { label: "Global Markets", href: routes.globalMarkets },
          { label: "Countries", href: routes.marketCountries },
        ]}
        current={{ label: name, href }}
      />
      <PageHero
        eyebrow={`Global Markets / ${group}`}
        title={[name]}
        text={textOf(name)}
        tone="sea"
        photo="half"
        actions={
          <>
            <SiteEnquiry country={name} />
            <Button
              href={routes.marketCountries}
              variant="outline"
              className="border-ink! bg-transparent! max-md:mt-3.5 md:mt-1"
            >
              Change country
            </Button>
          </>
        }
      >
        <div className="relative flex min-h-40 items-end overflow-hidden rounded-card md:min-h-[clamp(220px,18.5vw,326px)] xl:-mr-[calc(var(--gutter)*0.79)]">
          <Image
            src="/images/home/plant.jpg"
            alt="Manufacturing reference · Sahil Machines"
            fill
            preload
            sizes="(min-width: 768px) 50vw, 95vw"
            className="object-cover"
          />
          <p className="absolute left-[13px] top-[13px] rounded-xs bg-[#082238]/91 px-2 py-1.5 text-[10px] font-bold uppercase leading-[1.35] tracking-[0.106em] text-white">
            Project origin / Batala, India
          </p>
          <RouteStrip
            country={name}
            className="relative w-[88%] rounded-tr-card bg-[#004c50] px-3.5 py-3.5 md:px-6 md:py-4"
          />
        </div>
      </PageHero>

      <ProjectNotes
        slim
        eyebrow="Site planning"
        title={`Site requirements · ${name}`}
        fields={[
          { name: "Arrival", hint: "Receiving city and unloading access" },
          { name: "Installation", hint: "Foundation and utilities" },
          { name: "Support", hint: "Training and commissioning language" },
        ]}
        subject={`Site requirements · ${name}`}
        enquiryHref={routes.contact}
      />
      <StepNav
        tone="green"
        items={[
          { label: "Machine families to explore", section: "machines" },
          { label: "Component applications", section: "applications" },
          { label: `Delivery and installation in ${name}`, section: "delivery" },
        ]}
      />
      <MachinePicker
        eyebrow="Export planning"
        title={`Plan a delivery to ${name}`}
        families={pickerFamilies(region.picker, (family) => countryFamilyHref(name, family))}
        reviewLabel="Installation brief"
        firstPoint="Site access and unloading"
        action="Discuss delivery"
        details="Country & machine"
        subject={[`Destination — ${name}`]}
      />

      <MarketSection
        id="machines"
        title="Machine families to explore"
        lead="These are starting points for discussion. Confirm local availability and machine suitability with our team."
        link={{ label: "All machine markets", href: routes.machineMarkets }}
      >
        <MarketCards
          cards={region.families.map((family) => {
            const card = familyCard(family, countryFamilyHref(name, family));
            return { ...card, image: card.image!, label: card.group };
          })}
        />
      </MarketSection>
      <MarketSection
        id="applications"
        title="Component applications"
        link={{ label: "All industries", href: routes.industryMarkets }}
        sand
      >
        <RowLinks
          links={region.industries.map(({ name, href, examples }) => ({ label: name, href, text: examples }))}
        />
      </MarketSection>
      <MarketSection
        id="delivery"
        title={`Delivery and installation in ${name}`}
        link={{ label: "Installation & commissioning", href: routes.installation }}
      >
        <StepCards steps={deliverySteps} />
      </MarketSection>

      <MarketClosing topic={`Destination — ${name}`} />
    </>
  );
}
