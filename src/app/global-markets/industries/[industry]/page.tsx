import type { Metadata } from "next";
import Link from "next/link";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MarketCards } from "@/components/markets/market-cards";
import { MarketClosing } from "@/components/markets/market-closing";
import { MarketSection } from "@/components/markets/market-section";
import { MachinePicker } from "@/components/product/machine-picker";
import { CaptionPhoto } from "@/components/sections/caption-photo";
import { LinkFinder } from "@/components/sections/link-finder";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { PageHero } from "@/components/sections/page-hero";
import { StepCards } from "@/components/sections/step-cards";
import { StepNav } from "@/components/sections/step-nav";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { getFamily, slugOf } from "@/lib/catalogue";
import {
  deliverySteps,
  familyCard,
  findIndustry,
  industryFamilyHref,
  marketIndustries,
  pickerFamilies,
} from "@/lib/markets";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ industry: string }> };

export const generateStaticParams = () => marketIndustries.map(({ href }) => ({ industry: slugOf(href) }));

const find = async (params: Props["params"]) => findIndustry((await params).industry);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = await find(params);
  if (!industry) return notBuiltMetadata;
  const { name, examples, href } = industry;
  return {
    title: `${name} · Global Markets`,
    description: `${examples}. Review machining options and confirm project requirements with our team in India.`,
    alternates: { canonical: href },
  };
}

export default async function IndustryMarketPage({ params }: Props) {
  const industry = await find(params);
  if (!industry) return <NotBuilt path={["global-markets", "industries", (await params).industry]} />;

  const { name, href, examples, highlight, review, photo, overview } = industry;
  /** The banner and the quick links show the families in the order of the picker. */
  const links = industry.picker.map((id) => {
    const family = getFamily(id);
    return { label: family.name, href: industryFamilyHref(name, family) };
  });

  return (
    <>
      <Breadcrumbs
        parents={[
          { label: "Global Markets", href: routes.globalMarkets },
          { label: "Industries & Applications", href: routes.industryMarkets },
        ]}
        current={{ label: name, href }}
      />
      <PageHero
        eyebrow="Global Markets / Industry"
        title={[name]}
        text={`${examples}. Review machining options for your component and confirm project requirements with our team in India.`}
        tone="ocean"
        photo="half"
        stretch
        actions={
          <>
            <Button href={overview} className="max-md:px-3.5! max-md:text-[13px]!">
              Industry overview
            </Button>
            <TopicButton topic={`Industry: ${name}`} variant="ghost">
              International enquiry
            </TopicButton>
            <div className="mt-3 flex w-full flex-wrap gap-1.5">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex min-h-10 items-center justify-between gap-2.5 rounded-sm border border-[#c6d5dd] bg-white px-[11px] py-2 text-[13px] font-bold leading-[1.28] tracking-[-0.014em] text-ink transition-colors hover:border-brand hover:text-brand-dark md:min-h-[42px] md:px-3.5"
                >
                  {link.label} <Icon name="arrowRight" />
                </Link>
              ))}
            </div>
          </>
        }
      >
        <CaptionPhoto
          image={photo}
          label="Application examples"
          caption={highlight}
          tone="green"
          className="md:min-h-[clamp(220px,18.5vw,326px)]! xl:-mr-[calc(var(--gutter)*0.79)]"
        />
      </PageHero>

      <LinkFinder
        eyebrow="Explore"
        title="Choose a process for this industry"
        placeholder="Filter the related machine families"
        links={links.map(({ label, href }) => ({ label: `${label} · Market applications`, href }))}
      />
      <StepNav
        tone="green"
        items={[
          { label: "Machine families to consider", section: "machines" },
          { label: "Prepare an international project brief", section: "brief" },
        ]}
      />
      <MachinePicker
        eyebrow={name}
        title="Explore machines by application"
        families={pickerFamilies(industry.picker, (family) => industryFamilyHref(name, family))}
        review={review}
        subject={[highlight, `Industry: ${name}`]}
      />

      <MarketSection
        id="machines"
        title="Machine families to consider"
        lead="Compare the operation with your drawing, fixturing requirements and batch size."
      >
        <MarketCards
          cards={industry.families.map(getFamily).map((family) => {
            const card = familyCard(family, industryFamilyHref(name, family));
            return { ...card, image: card.image!, label: card.group };
          })}
        />
      </MarketSection>
      <MarketSection
        id="brief"
        title="Prepare an international project brief"
        link={{ label: "Explore destinations", href: routes.marketCountries }}
        sand
      >
        <StepCards steps={deliverySteps} />
      </MarketSection>

      <MarketClosing topic={`International enquiry\nIndustry: ${name}`} />
    </>
  );
}
