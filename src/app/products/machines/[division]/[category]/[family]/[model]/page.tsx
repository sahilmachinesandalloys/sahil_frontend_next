import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionNav } from "@/components/layout/section-nav";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ApplicationNote } from "@/components/product/application-note";
import { ApplicationParts } from "@/components/product/application-parts";
import { DriveCards } from "@/components/product/detail/drive-cards";
import { EquipmentLists } from "@/components/product/detail/equipment-lists";
import { FilmBand } from "@/components/product/detail/film-band";
import { MachineStructure } from "@/components/product/detail/machine-structure";
import { OverhangLesson } from "@/components/product/detail/overhang-lesson";
import { WorkpiecePhotos } from "@/components/product/detail/workpiece-photos";
import { DimensionLesson } from "@/components/product/dimension-lesson";
import { LinkListCard } from "@/components/product/link-list-card";
import { ModelRail } from "@/components/product/model-rail";
import { ProductHero } from "@/components/product/product-hero";
import { ProductTabs } from "@/components/product/product-tabs";
import { RecentTracker } from "@/components/product/recent-tracker";
import { RelatedModel } from "@/components/product/related-model";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { Credentials } from "@/components/sections/credentials";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { shopFloorPhotos } from "@/data/home";
import { lessonFor } from "@/data/lessons";
import { productDetails } from "@/data/product-details";
import { familyMedia, productMedia } from "@/data/product-media";
import { brochureOf, familyCatalogue } from "@/lib/brochures";
import {
  familiesIn,
  findByHref,
  getCategory,
  getCopy,
  getDivisionById,
  getFamily,
  getFocus,
  getSpecs,
  launchedModels,
  productTrail,
  relatedModels,
} from "@/lib/catalogue";
import { titleName } from "@/lib/names";
import { accessoriesFor, finderPart, industryPartsFor, isVertical, servicesFor } from "@/lib/product-links";
import { routes } from "@/lib/routes";
import { driveOf } from "@/lib/specs";

type Props = { params: Promise<{ division: string; category: string; family: string; model: string }> };

export const generateStaticParams = () =>
  launchedModels.map(({ href }) => {
    const [, , division, category, family, model] = href.split("/").filter(Boolean);
    return { division, category, family, model };
  });

const find = async (params: Props["params"]) => {
  const { division, category, family, model } = await params;
  return findByHref(launchedModels, [division, category, family, model]);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const model = await find(params);
  if (!model) return notBuiltMetadata;
  return {
    title: `${model.code} · ${getFamily(model.familyId).name}`,
    description: `${model.code} ${model.title}. ${getCopy(model.familyId).intro}`,
    alternates: { canonical: model.href },
    openGraph: { images: [model.image] },
  };
}

/** Machines whose page leads to the shop-floor photos: the vertical lathes and the photographed machines. */
function shopFloorOf({ id, familyId }: { id: string; familyId: string }) {
  const own = shopFloorPhotos.findIndex((photo) => photo.id === id);
  if (own < 0 && !["f0-0-0", "f0-0-1"].includes(familyId)) return undefined;
  return { photos: shopFloorPhotos, start: own >= 0 ? own : familyId === "f0-0-0" ? 0 : 3 };
}

export default async function ProductPage({ params }: Props) {
  const record = await find(params);
  if (!record) return <NotBuilt path={Object.values(await params)} />;

  const model = { ...record, specs: getSpecs(record.id) };
  const { code } = model;
  const family = familiesIn(model.divisionId).find((item) => item.id === model.familyId)!;
  const category = getCategory(family.categoryId);
  const copy = getCopy(family.id);
  const focus = getFocus(family.id);
  const context = `${family.name} · ${code}`;
  const media = { brochure: brochureOf(model.id), ...familyMedia[family.id], ...productMedia[model.id] };
  const detail = productDetails[model.id];
  const familyBrochure = familyCatalogue(family.id);
  const drives = [...new Set(model.specs.flatMap(({ label }) => driveOf(label) ?? []))];
  const driveChoice = drives.length > 1 ? drives : undefined;
  const part = finderPart(family);
  const industryParts = isVertical(category.id) ? undefined : industryPartsFor(family.id);
  const hasParts = !industryParts || industryParts.length > 0;

  const siblings = family.models.filter((item) => item.id !== model.id);
  const related = relatedModels(model);
  const sameFamily = related.every((item) => item.familyId === family.id);

  const casting = model.divisionId === "d5";
  const faqs = detail?.faqs ?? [
    ...(copy.questions ?? []).map(([question, answer]) => ({ question, answer })),
    {
      question: `What should I include in a ${code} quotation request?`,
      answer: `${copy.factors.join(", ")}. Include the material and intended ${casting ? "use" : "machining operation"}.`,
    },
    {
      question: "Where is the catalogue?",
      answer: media.brochure
        ? `Choose ${media.brochure.label} above or open the technical library for all related documents.`
        : "Open the technical library for all related documents.",
    },
    casting
      ? {
          question: "How do I check the mounting requirements?",
          answer: "Choose Mounting layout and describe the mating surface and fixing points for Engineering.",
        }
      : {
          question: "How do I check optional tooling?",
          answer:
            "Use Configure Machine to describe the workpiece and required operations. Engineering will review the interface and tooling.",
        },
  ];

  return (
    <>
      <RecentTracker id={model.id} />
      <Breadcrumbs
        parents={productTrail(model).map((item) => ({
          ...item,
          label: item.href === family.href ? titleName(item.label) : item.label,
        }))}
        current={{ label: code, href: model.href }}
      />
      <ProductHero
        model={model}
        family={{ ...family, factors: copy.factors }}
        category={category}
        division={getDivisionById(family.divisionId).name}
        focus={focus}
        intro={media.intro ?? copy.intro}
        siblings={family.models.map(({ id, code, href }) => ({ id, code, href }))}
        media={media}
        familyBrochure={familyBrochure}
        drives={driveChoice}
        film={category.id === "c3-0"}
        shopFloor={shopFloorOf(model)}
      />
      <SectionNav
        items={[
          { label: "Overview", section: "overview" },
          { label: "Specifications", section: "technical", tab: "specifications" },
          { label: "Construction", ...(detail ? { section: "construction" } : { tab: "construction" }) },
          { label: "Configurations", ...(detail ? { section: "configurations" } : { tab: "configurations" }) },
          { label: "Accessories", section: detail ? "supply" : "equipment" },
          { label: "Applications", section: detail ? "workpieces" : "application" },
          { label: "Videos", ...(detail ? { section: "films" } : { tab: "videos" }) },
          { label: "Documents", tab: "documents" },
          { label: "Academy", section: "academy" },
          { label: "FAQs", section: "faqs" },
        ]}
      />
      <ApplicationNote
        model={model}
        others={siblings.map((item) => ({ ...item, specs: getSpecs(item.id) }))}
        context={context}
        focus={focus}
        compact={Boolean(detail)}
      />
      <ModelRail family={family} models={family.models} currentId={model.id} />

      <section id="technical" className="section-y">
        <div className="wrap">
          <SectionHeading title="Technical information" bar />
          <ProductTabs
            model={model}
            siblings={family.models}
            family={{ ...copy, id: family.id, name: family.name, href: family.href }}
            category={category}
            media={media}
            familyBrochure={familyBrochure}
            drives={driveChoice}
            reference={detail?.reference}
          />
        </div>
      </section>

      {detail && (
        <>
          <MachineStructure structure={detail.structure} />
          <DriveCards drives={detail.drives} code={code} factors={copy.factors} />
          <EquipmentLists equipment={detail.equipment} />
          <WorkpiecePhotos workpieces={detail.workpieces} code={code} context={context} />
          <FilmBand film={detail.film} code={code} context={context} />
        </>
      )}

      <section id="equipment" className="section-y">
        <div className="wrap">
          {detail ? (
            <div className="mb-2 flex justify-end">
              <TextLink href={`${routes.findByWorkpiece}?part=${part}`}>Choose by workpiece</TextLink>
            </div>
          ) : (
            hasParts && <ApplicationParts code={code} context={context} links={industryParts} part={part} />
          )}
          <RevealGroup className="grid gap-3 md:grid-cols-2 md:gap-5">
            <RevealItem from="left">
              <LinkListCard
                title="Accessories"
                icon="tune"
                allHref={routes.accessories}
                links={accessoriesFor(family)}
              />
            </RevealItem>
            <RevealItem from="right">
              <LinkListCard title="Service" icon="gear" allHref={routes.care} links={servicesFor(family)} />
            </RevealItem>
          </RevealGroup>
          <p className="mt-3 text-[0.86rem] text-body">
            Ask Engineering to confirm accessory compatibility and service scope for {code}.
          </p>
        </div>
      </section>
      {detail ? (
        <OverhangLesson overhang={detail.overhang} code={code} context={context} />
      ) : (
        <DimensionLesson lesson={lessonFor(family)} code={code} context={context} focus={focus} />
      )}

      <section className="section-y bg-mist">
        <div className="wrap">
          <SectionHeading
            title={sameFamily ? "Related models" : "Related products"}
            bar
            align="center"
            className="mb-4"
          >
            <TextLink href={siblings.length > 0 ? family.href : category.href} className="min-h-10 text-[0.9rem]!">
              {siblings.length > 0 ? "View full family" : "Explore category"}
            </TextLink>
          </SectionHeading>
          <RevealGroup className="grid gap-3 sm:grid-cols-2 md:gap-[min(1.35vw,22px)] lg:grid-cols-4">
            {related.map((item) => (
              <RevealItem key={item.id} from="tilt">
                <RelatedModel
                  model={{ ...item, specs: getSpecs(item.id, 1) }}
                  currentId={model.id}
                  sameFamily={item.familyId === family.id}
                  familyHref={getFamily(item.familyId).href}
                />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
      <div id="faqs">
        <FaqSection items={faqs} roomy={Boolean(detail)} />
      </div>
      <Credentials />
      <ResourcesSupport context={code} />
      <CtaBand
        context={context}
        brochure={media.brochure}
        familyBrochure={familyBrochure}
        {...(detail && { eyebrow: `${code} / Batala, India`, title: detail.closing, stacked: true })}
      />
    </>
  );
}
