import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionNav } from "@/components/layout/section-nav";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { BrowseCards } from "@/components/product/browse-cards";
import { CompareFamily } from "@/components/product/compare-family";
import { CompareModels } from "@/components/product/compare-models";
import { FamilyHero } from "@/components/product/family-hero";
import { FamilyModels } from "@/components/product/family-models";
import { MachinePicker } from "@/components/product/machine-picker";
import { TechnicalData } from "@/components/product/technical-data";
import { TechnologyPanel } from "@/components/product/technology-panel";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { Credentials } from "@/components/sections/credentials";
import { CtaBand } from "@/components/sections/cta-band";
import { LinkStrip } from "@/components/sections/link-strip";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tabs } from "@/components/ui/tabs";
import { familyIntros } from "@/data/product-media";
import { brochureOf } from "@/lib/brochures";
import {
  familiesIn,
  findByHref,
  getCategory,
  getCopy,
  getDivisionById,
  getFocus,
  getSpecs,
  launchedFamilies,
  productTrail,
} from "@/lib/catalogue";
import { pickerFamily } from "@/lib/industries";
import { titleName } from "@/lib/names";
import { specRange } from "@/lib/specs";

type Props = { params: Promise<{ division: string; category: string; family: string }> };

export const generateStaticParams = () =>
  launchedFamilies.map(({ href }) => {
    const [, , division, category, family] = href.split("/").filter(Boolean);
    return { division, category, family };
  });

const find = async (params: Props["params"]) => {
  const { division, category, family } = await params;
  return findByHref(launchedFamilies, [division, category, family]);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const family = await find(params);
  if (!family) return notBuiltMetadata;
  return { title: family.name, description: getCopy(family.id).intro, alternates: { canonical: family.href } };
}

/** The original site shows the same family information under every tab. Add specific content here when it is ready. */
const technologyTabs = ["Construction", "Configurations", "Applications", "Videos", "Technology", "Resources"];

export default async function FamilyPage({ params }: Props) {
  const record = await find(params);
  if (!record) return <NotBuilt path={Object.values(await params)} />;

  const all = familiesIn(record.divisionId);
  const family = all.find((item) => item.id === record.id)!;
  const related = all.filter((item) => item.categoryId === family.categoryId && item.id !== family.id);
  const category = getCategory(family.categoryId);
  const copy = getCopy(family.id);
  const focus = getFocus(family.id);
  const models = family.models;
  const single = models.length === 1;
  const fullModels = models.map((model) => ({ ...model, specs: getSpecs(model.id) }));
  const facts = models[0].specs.map(({ label }) => ({
    label,
    value: specRange(models.map((model) => model.specs.find((spec) => spec.label === label)?.value)),
  }));
  const panel = (
    <TechnologyPanel
      title={family.name}
      text={copy.intro}
      factors={copy.factors}
      image={models[0].image}
      context={family.name}
    />
  );

  return (
    <>
      <Breadcrumbs parents={productTrail(family)} current={{ label: titleName(family.name), href: family.href }} />
      <FamilyHero
        family={family}
        category={category.name}
        division={getDivisionById(family.divisionId).name}
        focus={focus}
        intro={familyIntros[family.id]?.text ?? copy.intro}
        factors={copy.factors}
        documents={models.map(({ id, code }) => ({ code, brochure: brochureOf(id) }))}
        photoNote={`${models[0].code} · Family reference`}
      />

      <SectionNav
        light
        items={[
          { label: "Models", section: "models" },
          { label: "Comparison", section: "compare-family" },
          { label: "Technology", section: "technology" },
          { label: "Resources", section: "resources" },
          { label: "Enquiry", section: "enquiry" },
        ]}
      />

      <div className="bg-charcoal py-6 text-white md:py-[34px]">
        <RevealGroup as="dl" className="wrap grid grid-cols-2 gap-[18px] lg:grid-cols-4 lg:gap-0">
          {facts.map((fact) => (
            <RevealItem
              key={fact.label}
              className="lg:not-first:border-l lg:not-first:border-white/25 lg:not-first:pl-[2.5vw]"
            >
              <dt className="text-[0.82rem] leading-[1.55] text-[#dbe5ee] md:text-[0.9rem]">{fact.label}</dt>
              <dd className="mt-2 text-[clamp(1.11rem,1.9vw,2rem)] font-bold leading-[1.2] tracking-[-0.03em]">
                {fact.value}
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <LinkStrip
        eyebrow="SURAJ range"
        title="See the sizes together"
        items={models.map((model) => ({
          title: model.code,
          note: `${model.specs[0].label} · ${model.specs[0].review ? "Engineering review" : model.specs[0].value}`,
          href: model.href,
          image: model.photo,
        }))}
      />
      {single ? (
        <MachinePicker
          closed
          eyebrow="Model guide"
          title="At a glance"
          families={[pickerFamily(family.id)]}
          reviewLabel="Before selecting"
          subject={[]}
        />
      ) : (
        <CompareModels title="At a glance" families={[family]} />
      )}
      <FamilyModels family={family} />
      {single ? (
        <TechnicalData specs={fullModels[0].specs} />
      ) : (
        <CompareFamily models={fullModels} family={family.name} />
      )}

      <section id="technology" className="section-y border-t border-line">
        <div className="wrap">
          <SectionHeading title="Technology & capabilities" bar />
          <Tabs
            label="Technology and capabilities"
            items={technologyTabs.map((label) => ({ id: label.toLowerCase(), label, content: panel }))}
          />
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section-y bg-mist">
          <div className="wrap">
            <SectionHeading title="Related machine families" bar className="mb-4" />
            <BrowseCards
              items={related.map((item) => ({
                title: item.name,
                text: `${item.models.length} catalogue ${item.models.length === 1 ? "entry" : "entries"}`,
                href: item.href,
                image: item.models[0].image,
                cta: "Explore category",
              }))}
            />
          </div>
        </section>
      ) : (
        <section className="section-y bg-mist">
          <div className="wrap">
            <SectionHeading title="More machines" bar className="mb-4" />
            <Button href={category.href} variant="outline">
              Explore {category.name}
            </Button>
          </div>
        </section>
      )}
      <Credentials />
      <div id="resources">
        <ResourcesSupport context={family.name} />
      </div>
      <div id="enquiry">
        <CtaBand context={family.name} />
      </div>
    </>
  );
}
