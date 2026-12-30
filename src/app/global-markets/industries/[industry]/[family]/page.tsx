import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MarketCards } from "@/components/markets/market-cards";
import { MarketClosing } from "@/components/markets/market-closing";
import { MarketSection } from "@/components/markets/market-section";
import { MachinePicker } from "@/components/product/machine-picker";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectNotes } from "@/components/sections/project-notes";
import { RowLinks } from "@/components/sections/row-links";
import { StepNav } from "@/components/sections/step-nav";
import { FactTable } from "@/components/ui/fact-table";
import { Icon } from "@/components/ui/icon";
import { getFamily, getFocus, modelsIn, slugOf } from "@/lib/catalogue";
import {
  divisionOf,
  familyCard,
  findFamily,
  findIndustry,
  industryFamilyHref,
  machineLinks,
  marketIndustries,
  marketTitle,
  pickerFamilies,
  useOf,
} from "@/lib/markets";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ industry: string; family: string }> };

/** The machines suggested for each industry are built in advance. Any other machine is built on the first visit. */
export const generateStaticParams = () =>
  marketIndustries.flatMap(({ href, families }) =>
    families.map((id) => ({ industry: slugOf(href), family: slugOf(getFamily(id).href) })),
  );

const find = async (params: Props["params"]) => {
  const slugs = await params;
  return { industry: findIndustry(slugs.industry), family: findFamily(slugs.family), slugs };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry, family } = await find(params);
  if (!industry || !family) return notBuiltMetadata;
  return {
    title: `${marketTitle(family.name)} for ${industry.name}`,
    description: `${useOf(family.id)}. ${industry.examples}.`,
    alternates: { canonical: industryFamilyHref(industry.name, family) },
  };
}

export default async function IndustryMachinePage({ params }: Props) {
  const { industry, family, slugs } = await find(params);
  if (!industry || !family) {
    return <NotBuilt path={["global-markets", "industries", slugs.industry, slugs.family]} />;
  }

  const { id } = family;
  const title = marketTitle(family.name);
  const { question, points } = getFocus(id);
  const related = industry.families.filter((other) => other !== id).map(getFamily);
  const subject = [industry.highlight, `Industry: ${industry.name}`];

  return (
    <>
      <Breadcrumbs
        parents={[
          { label: "Global Markets", href: routes.globalMarkets },
          { label: "Industries & Applications", href: routes.industryMarkets },
          { label: industry.name, href: industry.href },
        ]}
        current={{ label: title, href: industryFamilyHref(industry.name, family) }}
      />
      <PageHero
        eyebrow={`Application / ${industry.name}`}
        title={[title]}
        text={`${industry.highlight}. ${question}`}
        tone="sea"
        photo="half"
        stretch
        actions={
          <>
            <TopicButton topic={[family.name, ...subject].join("\n")} className="max-md:px-3.5! max-md:text-[13px]!">
              International enquiry
            </TopicButton>
            <ol className="mt-0.5 w-full space-y-2">
              {points.map((point, i) => (
                <li key={point} className="flex items-baseline gap-[11px] text-[15px] font-bold leading-[1.35]">
                  <span className="text-xs text-[#006763]">{String(i + 1).padStart(2, "0")}</span>
                  {point}
                </li>
              ))}
            </ol>
          </>
        }
      >
        <div className="flex h-full min-h-40 flex-col md:min-h-[clamp(220px,18.5vw,326px)]">
          <div className="relative min-h-[136px] flex-1 overflow-hidden rounded-card">
            <Image
              src={industry.photo}
              alt=""
              fill
              preload
              sizes="(min-width: 768px) 45vw, 92vw"
              className="object-cover"
            />
          </div>
          <Link
            href={family.href}
            className="group relative -mt-14 ml-[10%] flex items-center justify-between gap-2 rounded-card border-l-[5px] border-[#006763] bg-white px-3 py-2 shadow-[0_9px_25px_rgb(0_0_0/0.12)] transition hover:-translate-y-0.5 md:-mb-0 md:-mt-[47px] md:gap-3.5 md:py-2.5 md:pl-2.5 md:pr-[19px]"
          >
            <Image
              src={modelsIn(id)[0].image}
              alt=""
              width={179}
              height={85}
              className="h-[62px] w-20 object-contain md:h-[85px] md:w-[27%]"
            />
            <strong className="flex-1 text-[13px] leading-[1.28] tracking-[-0.012em] group-hover:text-brand-dark md:text-[clamp(15px,1.19vw,21px)]">
              {family.name}
            </strong>
            <Icon name="arrowRight" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </PageHero>

      <ProjectNotes
        slim
        hideNames
        eyebrow={industry.name}
        title="Map the production requirement"
        fields={points.map((name, i) => ({
          name,
          hint: ["Material or type", "Dimension or operation", "Acceptance requirement"][i],
        }))}
        subject={[family.name, ...subject].join("\n")}
        enquiryHref={routes.contact}
      />
      <StepNav
        tone="green"
        items={[
          { label: "Review your component", section: "component" },
          { label: "Models for engineering review", section: "models" },
          ...(related.length ? [{ label: "Related machine families", section: "related" }] : []),
        ]}
      />
      <MachinePicker
        eyebrow={industry.name}
        title="Explore machines by application"
        families={pickerFamilies([id])}
        review={useOf(id)}
        subject={subject}
      />

      <MarketSection
        id="component"
        title="Review your component"
        link={{ label: "Application engineering", href: routes.applicationEngineering }}
        sand
      >
        <FactTable
          columns={["Application", "Engineering review"]}
          rows={[
            ["Component examples", industry.examples],
            ["Operation to evaluate", useOf(id)],
            ["Workholding", "Confirm accessible faces, datums and clamping clearances."],
            ["Acceptance", "Agree tolerances, measurement method and test piece before selection."],
          ]}
        />
      </MarketSection>
      <MarketSection
        id="models"
        eyebrow={divisionOf(family)}
        title="Models for engineering review"
        link={{ label: "View the complete family", href: family.href }}
      >
        <RowLinks links={machineLinks(id)} />
      </MarketSection>
      {related.length > 0 && (
        <MarketSection id="related" title="Related machine families" sand>
          <MarketCards
            cards={related.map((other) => {
              const card = familyCard(other, industryFamilyHref(industry.name, other));
              return { ...card, image: card.image!, label: card.group };
            })}
          />
        </MarketSection>
      )}

      <MarketClosing topic={[family.name, ...subject].join("\n")} />
    </>
  );
}
