import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DestinationForm } from "@/components/markets/destination-form";
import { MachineHero } from "@/components/markets/machine-hero";
import { MarketClosing } from "@/components/markets/market-closing";
import { MarketSection } from "@/components/markets/market-section";
import { SiteEnquiry } from "@/components/markets/site-enquiry";
import { MachinePicker } from "@/components/product/machine-picker";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { ProjectNotes } from "@/components/sections/project-notes";
import { RowLinks } from "@/components/sections/row-links";
import { StepCards } from "@/components/sections/step-cards";
import { StepNav } from "@/components/sections/step-nav";
import { countries } from "@/data/countries";
import { getFocus, slugOf } from "@/lib/catalogue";
import {
  countryFamilyHref,
  deliverySteps,
  destinationsFor,
  divisionOf,
  findCountry,
  findFamily,
  heroModels,
  machineLinks,
  marketTitle,
  pickerFamilies,
  regionOf,
  useOf,
} from "@/lib/markets";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ country: string; family: string }> };

/** The machines suggested for each country are built in advance. Any other machine is built on the first visit. */
export const generateStaticParams = () =>
  countries.flatMap(({ href, group }) =>
    regionOf(group!).families.map((family) => ({ country: slugOf(href), family: slugOf(family.href) })),
  );

const find = async (params: Props["params"]) => {
  const slugs = await params;
  return { country: findCountry(slugs.country), family: findFamily(slugs.family), slugs };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, family } = await find(params);
  if (!country || !family) return notBuiltMetadata;
  return {
    title: `${marketTitle(family.name)} for ${country.label}`,
    description: `${useOf(family.id)}. Confirm the installation scope and delivery requirements for ${country.label}.`,
    alternates: { canonical: countryFamilyHref(country.label, family) },
  };
}

export default async function CountryMachinePage({ params }: Props) {
  const { country, family, slugs } = await find(params);
  if (!country || !family) return <NotBuilt path={["global-markets", slugs.country, slugs.family]} />;

  const { id } = family;
  const place = country.label;
  const title = marketTitle(family.name);
  const href = countryFamilyHref(place, family);

  return (
    <>
      <Breadcrumbs
        parents={[
          { label: "Global Markets", href: routes.globalMarkets },
          { label: "Countries", href: routes.marketCountries },
          country,
        ]}
        current={{ label: title, href }}
      />
      <MachineHero
        eyebrow={`Project destination / ${place}`}
        title={title}
        text={`${useOf(id)}. Confirm the installation scope and delivery requirements for ${place}.`}
        models={heroModels(id)}
        focus={getFocus(id)}
        country={place}
      >
        <SiteEnquiry country={place} subject={family.name} tone="rust" />
      </MachineHero>

      <ProjectNotes
        slim
        eyebrow="Site planning"
        title={`Prepare the installation brief · ${place}`}
        fields={[
          { name: "Site access", hint: "Smallest door or aisle width" },
          { name: "Handling", hint: "Available lifting capacity" },
          { name: "Utilities", hint: "Local voltage and frequency" },
        ]}
        subject={`Installation brief · ${family.name} · ${place}`}
        enquiryHref={routes.contact}
      />
      <StepNav
        tone="warm"
        items={[
          { label: "Models for engineering review", section: "models" },
          { label: `Prepare for delivery to ${place}`, section: "delivery" },
        ]}
      />
      <MachinePicker
        eyebrow="Export planning"
        title={`Plan a delivery to ${place}`}
        families={pickerFamilies([id])}
        reviewLabel="Installation brief"
        firstPoint="Site access and unloading"
        action="Discuss delivery"
        subject={[`Destination — ${place}`]}
      />

      <MarketSection
        id="models"
        eyebrow={divisionOf(family)}
        title="Models for engineering review"
        link={{ label: "View the complete family", href: family.href }}
      >
        <RowLinks links={machineLinks(id)} />
      </MarketSection>
      <MarketSection
        id="delivery"
        title={`Prepare for delivery to ${place}`}
        lead="Destination-specific supply and support require commercial and engineering review."
        sand
      >
        <StepCards steps={deliverySteps} />
        <DestinationForm key={href} countries={destinationsFor(family)} start={href} />
      </MarketSection>

      <MarketClosing topic={`${family.name}\nDestination — ${place}`} />
    </>
  );
}
