import type { Metadata } from "next";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DestinationForm } from "@/components/markets/destination-form";
import { MachineHero } from "@/components/markets/machine-hero";
import { MarketClosing } from "@/components/markets/market-closing";
import { MarketSection } from "@/components/markets/market-section";
import { MachinePicker } from "@/components/product/machine-picker";
import { LinkFinder } from "@/components/sections/link-finder";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { RowLinks } from "@/components/sections/row-links";
import { StepNav } from "@/components/sections/step-nav";
import { countries } from "@/data/countries";
import { catalogue, getFocus, slugOf } from "@/lib/catalogue";
import {
  destinationsFor,
  divisionOf,
  familyMarketHref,
  findFamily,
  heroModels,
  industriesWith,
  industryFamilyHref,
  machineLinks,
  marketTitle,
  pickerFamilies,
  useOf,
} from "@/lib/markets";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ family: string }> };

export const generateStaticParams = () => catalogue.families.map(({ href }) => ({ family: slugOf(href) }));

const find = async (params: Props["params"]) => findFamily((await params).family);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const family = await find(params);
  if (!family) return notBuiltMetadata;
  return {
    title: `${marketTitle(family.name)} · Machine Markets`,
    description: `${useOf(family.id)}. Choose a model and destination for project planning.`,
    alternates: { canonical: familyMarketHref(family) },
  };
}

export default async function MachineMarketPage({ params }: Props) {
  const family = await find(params);
  if (!family) return <NotBuilt path={["global-markets", "machines", (await params).family]} />;

  const { id, name } = family;
  const title = marketTitle(name);
  const industries = industriesWith(id);

  return (
    <>
      <Breadcrumbs
        parents={[
          { label: "Global Markets", href: routes.globalMarkets },
          { label: "Machine Markets", href: routes.machineMarkets },
        ]}
        current={{ label: title, href: familyMarketHref(family) }}
      />
      <MachineHero
        eyebrow={`Global Markets / ${divisionOf(family)}`}
        title={title}
        text={`${useOf(id)}. Choose a model and destination for project planning.`}
        models={heroModels(id)}
        focus={getFocus(id)}
      >
        <TopicButton topic={`International enquiry · ${name}`} className="max-md:px-3.5! max-md:text-[13px]!">
          International enquiry
        </TopicButton>
      </MachineHero>

      <LinkFinder
        eyebrow="Explore"
        title="Check another destination"
        placeholder="Search countries by name"
        links={countries}
      />
      <StepNav
        tone="warm"
        items={[
          { label: "Models for engineering review", section: "models" },
          { label: "Explore by destination", section: "destination" },
          ...(industries.length ? [{ label: "Related applications", section: "applications" }] : []),
        ]}
      />
      <MachinePicker
        closed
        eyebrow="Model guide"
        title="Compare sizes before choosing a market"
        families={pickerFamilies([id])}
        subject={["Machine Markets"]}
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
        id="destination"
        title="Explore by destination"
        lead="Destination-specific supply and support require commercial and engineering review."
        sand
      >
        <DestinationForm countries={destinationsFor(family)} />
      </MarketSection>
      {industries.length > 0 && (
        <MarketSection id="applications" title="Related applications">
          <RowLinks
            links={industries.map(({ name, examples }) => ({
              label: name,
              href: industryFamilyHref(name, family),
              text: examples,
            }))}
          />
        </MarketSection>
      )}

      <MarketClosing topic={`International enquiry · ${name}`} />
    </>
  );
}
