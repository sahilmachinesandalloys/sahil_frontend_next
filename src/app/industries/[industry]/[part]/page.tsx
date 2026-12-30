import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WorkpieceList } from "@/components/industry/workpiece-list";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MachinePicker } from "@/components/product/machine-picker";
import { ModelRows } from "@/components/product/model-rows";
import { DarkBand } from "@/components/sections/dark-band";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { PageHero, type HeroTone } from "@/components/sections/page-hero";
import { ProjectNotes } from "@/components/sections/project-notes";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepNav, type StepTone } from "@/components/sections/step-nav";
import { Button } from "@/components/ui/button";
import { FactTable } from "@/components/ui/fact-table";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { getFamily, getFocus, modelsIn, slugOf } from "@/lib/catalogue";
import { launchedApplications, pickerFamily } from "@/lib/industries";
import { titleName } from "@/lib/names";
import { applicationEnquiry, routes } from "@/lib/routes";

type Props = { params: Promise<{ industry: string; part: string }> };

export const generateStaticParams = () =>
  launchedApplications.map(({ industry, href }) => ({ industry: slugOf(industry.href), part: slugOf(href) }));

const find = async (params: Props["params"]) => {
  const { industry, part } = await params;
  return launchedApplications.find(({ href }) => href === `/industries/${industry}/${part}/`);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const record = await find(params);
  if (!record) return notBuiltMetadata;
  const { industry, part, familyId, href } = record;
  const { name } = getFamily(familyId);
  return {
    title: part ? `${part.name} machining · ${industry.name}` : `${name} · ${industry.name}`,
    description: part
      ? `${part.operation}. ${part.check} See ${name} for this part.`
      : `${name} for ${industry.highlight.toLowerCase()}. ${getFocus(familyId).question}`,
    alternates: { canonical: href },
  };
}

/** Colours of the page by machine division. */
const look: Record<string, { tone: HeroTone; steps: StepTone; accent: string; tint: string }> = {
  d0: { tone: "warm", steps: "peach", accent: "#b73b0f", tint: "#ffede2" },
  d1: { tone: "sky", steps: "blue", accent: "#1356af", tint: "#e6f2fc" },
  d2: { tone: "sea", steps: "green", accent: "#006763", tint: "#e1f4f0" },
  d3: { tone: "lilac", steps: "indigo", accent: "#3f48ae", tint: "#eeefff" },
  d4: { tone: "cream", steps: "warm", accent: "#9d3c00", tint: "#fff1d9" },
};

/** What a visitor notes about the part. */
const checkFields = [
  { name: "Workpiece", hint: "Blank size and material" },
  { name: "Setup", hint: "Location and restraint" },
  { name: "Inspection", hint: "Critical tolerance and method" },
];

/** One part of an industry with its machine, or one machine that suits the industry. */
export default async function ApplicationPage({ params }: Props) {
  const record = await find(params);
  if (!record) return <NotBuilt path={["industries", ...Object.values(await params)]} />;

  const { industry, part, familyId, href } = record;
  const family = getFamily(familyId);
  const focus = getFocus(familyId);
  const title = part ? `${part.name} machining` : titleName(family.name);
  const { tone, steps, accent, tint } = look[family.divisionId] ?? look.d0;
  const colors = { "--accent": accent, "--tint": tint } as CSSProperties;
  const enquiryHref = applicationEnquiry({
    machine: family.name,
    industry: industry.name,
    workpiece: part && `${part.name} · ${part.material}`,
    operation: part?.operation,
  });
  const others = `Other components in ${industry.name}`;
  const smallButton = "max-md:px-3! max-md:text-[13px]!";

  return (
    <>
      <Breadcrumbs
        parents={[
          { label: "Industries", href: routes.industries },
          { label: industry.name, href: industry.href },
        ]}
        current={{ label: title, href }}
      />
      <PageHero
        eyebrow={industry.name}
        title={[title]}
        text={part ? `${part.operation}. ${part.check}` : `${industry.highlight}. ${focus.question}`}
        tone={tone}
        photo={part ? "wide" : "half"}
        plain={!part}
        small={!part}
        flip
        stretch
        actions={
          <>
            <Button href={enquiryHref} className={smallButton}>
              Engineering enquiry
            </Button>
            <Button href={family.href} variant="outline" className={`${smallButton} border-ink! bg-transparent!`}>
              View machine family
            </Button>
            {part ? (
              <p style={colors} className="mt-0.5 w-full">
                <span className="block w-fit border-l-[3px] border-(--accent) py-1 pl-4">
                  <span className="block text-[11px] font-bold uppercase leading-[1.45] tracking-[0.12em] text-(--accent)">
                    {part.name}
                  </span>
                  <strong className="mt-[5px] block text-[15px] leading-[1.3] tracking-[-0.02em] text-ink md:text-[17px]">
                    {industry.review}
                  </strong>
                </span>
              </p>
            ) : (
              <ul style={colors} className="mt-0.5 flex w-full flex-wrap gap-2 md:gap-[9px]">
                {focus.points.map((point, i) => (
                  <li
                    key={point}
                    className="flex items-baseline gap-2.5 rounded-sm bg-(--tint) px-[9px] py-2 text-[15px] font-bold leading-[1.35] tracking-[-0.02em]"
                  >
                    <span className="text-xs text-(--accent)">{`0${i + 1}`}</span> {point}
                  </li>
                ))}
              </ul>
            )}
          </>
        }
      >
        <div
          style={colors}
          className={cn(
            "relative flex h-full min-h-40 flex-col overflow-hidden rounded-card md:min-h-[clamp(220px,18.45vw,326px)]",
            part && "justify-end",
          )}
        >
          <Image
            src={part?.photo ?? industry.photo ?? industry.image}
            alt=""
            fill
            preload
            sizes="(min-width: 768px) 48vw, 95vw"
            className="object-cover object-[50%_44%]"
          />
          <Link
            href={family.href}
            className={cn(
              "group relative flex items-center justify-between gap-2 rounded-card bg-white px-3 py-[9px] text-ink shadow-[0_5px_20px_rgb(0_0_0/0.13)] md:gap-3.5 md:py-2.5 md:pl-2.5 md:pr-[19px]",
              part ? "m-[9px] border-b-4 border-(--accent) md:m-4" : "mx-3 mt-[18px] border-l-[5px] border-(--accent)",
            )}
          >
            <span className="relative h-[62px] w-[87px] shrink-0 md:h-[85px] md:w-[27%]">
              <Image
                src={modelsIn(family.id)[0].photo}
                alt=""
                fill
                sizes="180px"
                className="object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <strong className="flex-1 text-[13px] leading-[1.28] tracking-[-0.012em] group-hover:text-brand-dark md:text-[clamp(13px,1.19vw,21px)]">
              {family.name}
            </strong>
            <Icon name="arrowRight" className="size-[21px] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </PageHero>

      <ProjectNotes
        slim
        hideNames={!part}
        eyebrow={part?.name ?? industry.name}
        title="Check your workpiece"
        fields={checkFields}
        subject={[industry.name, part && title, family.name].filter(Boolean).join(" · ")}
        enquiryHref={enquiryHref}
      />
      <StepNav
        tone={steps}
        items={[
          { label: "Application review", section: "application-review" },
          { label: family.name, section: "models" },
          { label: others, section: "other-components" },
        ]}
      />
      <MachinePicker
        eyebrow={industry.name}
        title={part ? "Explore models for this part" : "Explore machines by application"}
        families={[pickerFamily(family.id)]}
        review={part?.operation}
        subject={[part ? title : industry.highlight, `Industry: ${industry.name}`]}
      />

      <section id="application-review" className="section-y">
        <div className="wrap">
          <SectionHeading eyebrow="Before model selection" title="Application review" className="mb-4" />
          <FactTable
            columns={["Selection point", "Engineering input"]}
            rows={[
              ["Industry", industry.name],
              ...(part
                ? [
                    ["Workpiece", `${part.name} · ${part.material}`] as [string, string],
                    ["Operation", part.operation] as [string, string],
                  ]
                : []),
              ["Machine family", family.name],
              ["Capacity check", "Blank dimensions, total fixture load and tool clearance"],
              ["Acceptance check", "Critical dimensions, surface finish and inspection method"],
            ]}
          />
        </div>
      </section>

      <section id="models" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading eyebrow="Catalogue models" title={family.name} />
          <p className="mb-4 mt-3 max-w-[727px] leading-[1.56] text-[#535a5e] md:mt-3.5 md:text-[clamp(1rem,1.02vw,1.125rem)]">
            Compare published specifications against your part. Engineering must confirm tooling, workholding, capacity
            and process suitability.
          </p>
          <ModelRows familyId={family.id} />
        </div>
      </section>

      <section id="other-components" className="section-y">
        <div className="wrap">
          <SectionHeading title={others} bar className="mb-4">
            <TextLink href={industry.solution.href}>{industry.solution.label}</TextLink>
          </SectionHeading>
          <WorkpieceList industry={industry} parts={industry.parts.filter((item) => item !== part)} />
        </div>
      </section>

      <DarkBand
        title="Review your drawing with Sahil"
        text="Include the stock size, material grade and the most demanding feature."
      >
        <Button href={enquiryHref} className="max-md:px-4! max-md:text-[13px]!">
          Engineering Enquiry
        </Button>
        <Button href={routes.caseStudies} variant="ghost">
          Case studies
        </Button>
      </DarkBand>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
