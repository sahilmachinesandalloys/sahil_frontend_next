import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WorkpieceList } from "@/components/industry/workpiece-list";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MachinePicker } from "@/components/product/machine-picker";
import { LinkFinder } from "@/components/sections/link-finder";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepCards } from "@/components/sections/step-cards";
import { StepNav } from "@/components/sections/step-nav";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFamily, slugOf } from "@/lib/catalogue";
import { launchedIndustries, machineHref, partHref, pickerFamily, type Industry } from "@/lib/industries";
import { applicationEnquiry, routes } from "@/lib/routes";

type Props = { params: Promise<{ industry: string }> };

export const generateStaticParams = () => launchedIndustries.map(({ href }) => ({ industry: slugOf(href) }));

const find = async (params: Props["params"]) => {
  const { industry } = await params;
  return launchedIndustries.find(({ href }) => slugOf(href) === industry);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = await find(params);
  if (!industry) return notBuiltMetadata;
  return {
    title: `${industry.name} · Industries`,
    description: `CNC machines for ${industry.highlight.toLowerCase()}. ${industry.summary}.`,
    alternates: { canonical: industry.href },
  };
}

const reviewSteps = [
  { title: "Workpiece", text: "Specify the material grade, blank size and mass." },
  { title: "Operation", text: "Mark the machining datums and critical tolerances." },
  { title: "Production", text: "Share the batch size, handling method and available time per part." },
];

/** Page about the part a family suits. Families without a part of their own use the first one. */
const detailsHref = (industry: Industry, familyId: string) =>
  partHref(
    industry,
    industry.parts.find((part) => part.familyId === familyId) ??
      industry.parts.find((part) => part.familyId === industry.families[0])!,
  );

export default async function IndustryPage({ params }: Props) {
  const industry = await find(params);
  if (!industry) return <NotBuilt path={["industries", (await params).industry]} />;

  const quickParts = industry.quickParts.map((name) => industry.parts.find((part) => part.name === name)!);
  const choices = industry.families.map((id) => {
    const { name } = getFamily(id);
    const part = industry.parts.find((item) => item.familyId === id);
    return part
      ? { label: `${part.name} machining · ${name}`, href: partHref(industry, part) }
      : { label: name, href: machineHref(industry, id) };
  });

  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Industries", href: routes.industries }]}
        current={{ label: industry.name, href: industry.href }}
      />
      <PageHero
        eyebrow={industry.group}
        title={[industry.name]}
        text={industry.summary}
        tone="white"
        flip
        stretch
        actions={
          <>
            <Button
              href={applicationEnquiry({ industry: industry.name })}
              className="max-md:px-3.5! max-md:text-[13px]!"
            >
              Engineering enquiry
            </Button>
            <ul className="mt-3.5 flex w-full flex-wrap gap-1.5">
              {quickParts.map((part) => (
                <li key={part.name}>
                  <Link
                    href={partHref(industry, part)}
                    className="group flex min-h-10 items-center gap-2.5 rounded-sm border border-[#c6d5dd] bg-white px-[11px] text-[13px] font-bold leading-[1.28] tracking-[-0.014em] transition-colors hover:border-brand hover:text-brand-dark md:min-h-[42px] md:px-3.5"
                  >
                    {part.name}
                    <Icon name="arrowRight" className="size-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        }
      >
        <div className="relative flex h-full min-h-40 items-end justify-end overflow-hidden rounded-card md:min-h-[clamp(200px,16vw,283px)] xl:-ml-[calc(var(--gutter)*0.65)]">
          <Image
            src={industry.photo ?? industry.image}
            alt=""
            fill
            preload
            sizes="(min-width: 768px) 48vw, 95vw"
            className="object-cover object-[50%_44%]"
          />
          <p className="relative w-fit max-w-[93%] rounded-tl-card border-l-[5px] border-[#a9cfff] bg-[#1e316b] px-[15px] py-3 text-white md:max-w-[90%] md:px-[25px] md:py-[18px]">
            <span className="mb-1 block text-[10.5px] font-bold uppercase leading-[1.45] tracking-[0.12em] text-[#a9cfff]">
              Workpieces
            </span>
            <strong className="block text-[19px] leading-[1.14] tracking-[-0.038em] md:text-[clamp(19px,1.8vw,31.75px)]">
              {industry.highlight}
            </strong>
          </p>
        </div>
      </PageHero>

      <LinkFinder
        eyebrow="Explore"
        title="Choose a workpiece or machine"
        placeholder="Filter by part or process"
        links={choices}
      />
      <StepNav
        items={[
          { label: "What are you machining?", section: "workpieces" },
          { label: "Prepare for a technical review", section: "technical-review" },
        ]}
      />
      <MachinePicker
        eyebrow={industry.name}
        title="Explore machines by application"
        families={industry.families.map((id) => pickerFamily(id, detailsHref(industry, id)))}
        review={industry.review}
        subject={[industry.highlight, `Industry: ${industry.name}`]}
      />

      <section id="workpieces" className="section-y">
        <div className="wrap">
          <SectionHeading eyebrow="Component selection" title="What are you machining?" />
          <p className="mb-4 mt-3 max-w-[727px] leading-[1.56] text-[#535a5e] md:mt-3.5 md:text-[clamp(1rem,1.02vw,1.125rem)]">
            Choose a workpiece to inspect a possible process and the corresponding model range. Final selection depends
            on your drawing and production conditions.
          </p>
          <WorkpieceList industry={industry} />
        </div>
      </section>

      <section id="technical-review" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading title="Prepare for a technical review" bar className="mb-4" />
          <StepCards steps={reviewSteps} />
          <RowLinks
            links={[
              industry.solution,
              { label: "Machining videos", href: routes.videos },
              { label: "CNC Academy", href: routes.academy },
              { label: "All industries", href: routes.industries },
            ]}
          />
        </div>
      </section>

      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
