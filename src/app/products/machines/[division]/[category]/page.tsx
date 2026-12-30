import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ApplicationStart } from "@/components/product/application-start";
import { BrowseCards } from "@/components/product/browse-cards";
import { CapacityProvider } from "@/components/product/capacity";
import { CapacityFinder } from "@/components/product/capacity-finder";
import { CompareModels } from "@/components/product/compare-models";
import { FamilyCards } from "@/components/product/family-cards";
import { RangeTable } from "@/components/product/range-table";
import { themeOfDivision } from "@/components/product/themes";
import { Credentials } from "@/components/sections/credentials";
import { CtaBand } from "@/components/sections/cta-band";
import { ImageTextSection } from "@/components/sections/image-text-section";
import { LinkStrip } from "@/components/sections/link-strip";
import { PhotoHero } from "@/components/sections/photo-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { alignSpecs } from "@/data/capacity-fields";
import { getCategoryContent } from "@/data/category-content";
import {
  catalogue,
  categoriesIn,
  familiesIn,
  findByHref,
  getCopy,
  getDivisionById,
  getSpecs,
  productTrail,
} from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ division: string; category: string }> };

export const generateStaticParams = () =>
  catalogue.categories.map(({ href }) => {
    const [, , division, category] = href.split("/").filter(Boolean);
    return { division, category };
  });

const find = async (params: Props["params"]) => {
  const { division, category } = await params;
  return findByHref(catalogue.categories, [division, category]);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await find(params);
  if (!category) return {};
  return { title: category.name, description: getCopy(category.id).intro, alternates: { canonical: category.href } };
}

export default async function CategoryPage({ params }: Props) {
  const category = await find(params);
  if (!category) notFound();

  const copy = getCopy(category.id);
  const content = getCategoryContent(category.id);
  const division = getDivisionById(category.divisionId);
  const families = familiesIn(division.id).filter((family) => family.categoryId === category.id);
  const models = families.flatMap((family) =>
    family.models.map((model) => alignSpecs({ ...model, specs: getSpecs(model.id) }, content.fields, family.name)),
  );
  const related = categoriesIn(division.id).filter((item) => item.id !== category.id);
  const theme = themeOfDivision(division.id);
  const filters = content.byApplication ? [] : content.fields.slice(1);
  const modelWord = models.length === 1 ? "model" : "models";

  return (
    <CapacityProvider models={models} fields={filters}>
      <Breadcrumbs parents={productTrail(category)} current={{ label: category.name, href: category.href }} />
      <PhotoHero
        theme={theme.hero}
        isolated={content.isolated}
        slides={content.slides}
        eyebrow={`SURAJ\u00a0 /\u00a0 ${division.name}`}
        title={category.name}
        text={content.intro ?? copy.intro}
        image={content.hero}
        actions={
          <>
            <Button
              href="#families"
              iconAfter="chevronDown"
              className="max-md:gap-1! max-md:px-2! max-md:text-[12px]! max-md:tracking-[0.03em]!"
            >
              {families.length === 1 ? "Explore family" : "Explore families"}
            </Button>
            <EnquiryButton
              variant="ghost"
              label="Request quotation"
              className="max-md:px-2! max-md:text-[12px]!"
              context={category.name}
            />
            <Link
              href={routes.catalogues}
              className="flex min-h-11 items-center gap-0.5 text-[11.5px] font-bold hover:underline md:gap-[9px] md:px-[9px] md:text-sm"
            >
              <Icon name="download" className="size-[1.1rem] text-brand-soft" /> Catalogue
            </Link>
            <a href="#range" className="text-sm font-bold max-md:hidden hover:underline">
              {models.length} {modelWord} ↓
            </a>
          </>
        }
      >
        {!content.slides && (
          <p
            className={cn(
              theme.bar,
              "ml-auto flex w-fit items-baseline gap-2 rounded-card px-[18px] py-3 text-[15px] max-md:hidden",
            )}
          >
            <b className={cn(theme.count, "text-[2rem] leading-[1.55] tracking-[-0.045em]")}>
              {String(models.length).padStart(2, "0")}
            </b>{" "}
            {modelWord}
          </p>
        )}
      </PhotoHero>
      {content.byApplication ? (
        <ApplicationStart name={category.name} factors={copy.factors} background={theme.finder} bar={theme.bar} />
      ) : (
        <CapacityFinder background={theme.finder} bar={theme.bar} {...content.finder} />
      )}
      <LinkStrip
        eyebrow="SURAJ range"
        title="Compare machine families"
        items={families.map((family) => ({
          title: family.name,
          note: `${family.models.length} ${family.models.length === 1 ? "model" : "models"}`,
          href: family.href,
          image: family.models[0].photo,
        }))}
      />
      <section id="families" className="section-y">
        <div className="wrap">
          <SectionHeading
            eyebrow="Explore the range"
            title={families.length === 1 ? "Machine family" : "Machine families"}
            align="end"
            eyebrowClassName="mb-0! max-md:hidden"
            className="mb-4"
          >
            <TextLink href="#range" className="text-xs! md:text-sm!">
              All {models.length} entries <Icon name="arrowRight" className="size-[1.1rem]" />
            </TextLink>
          </SectionHeading>
          <FamilyCards families={families} short={content.families} />
        </div>
      </section>
      <CompareModels families={families} />
      <RangeTable
        name={category.name}
        families={families.map(({ id, name }) => ({ id, name: content.families?.[id]?.name ?? name }))}
        filtersLabel={content.byApplication ? "Requirements" : content.finder && "Workpiece filters"}
        sortable={!content.byApplication}
        columns={content.fields}
      />
      <ImageTextSection
        look="guide"
        image={content.guidePhoto}
        imageAlt=""
        eyebrow={content.guide?.eyebrow ?? "Selection guide"}
        title={content.guide?.title ?? copy.use}
        text={content.guide ? undefined : copy.intro}
      >
        <ol className="divide-y divide-[#ccd5da] border-t border-[#ccd5da]">
          {content.guide?.steps.map(({ title, text }, i) => (
            <li key={title} className="flex items-baseline gap-3 py-4 md:gap-[19px]">
              <span className="text-sm font-bold text-brand-dark">{`0${i + 1}`}</span>
              <div>
                <h3 className="text-lg font-bold leading-[1.12] tracking-[-0.032em]">{title}</h3>
                <p className="mt-[5px] text-pretty text-[15px] leading-[1.58] text-[#53636c]">{text}</p>
              </div>
            </li>
          )) ??
            copy.factors.map((factor, i) => (
              <li
                key={factor}
                className="flex items-baseline gap-3 py-[15px] text-lg font-bold leading-[1.22] tracking-[-0.032em] md:gap-[19px]"
              >
                <span className="text-sm tracking-normal text-brand-dark">{`0${i + 1}`}</span>
                {factor}
              </li>
            ))}
        </ol>
        <TextLink href={routes.academy} className="mt-2.5 text-sm!">
          Explore CNC Academy <Icon name="arrowRight" className="size-[1.1rem]" />
        </TextLink>
      </ImageTextSection>
      <section className="section-y bg-[#f1f4f5]">
        <div className="wrap">
          <SectionHeading title={content.relatedTitle ?? `Explore ${division.name}`} className="mb-4">
            <TextLink href={division.href} className="text-xs! md:text-sm!">
              {content.relatedTitle ? `All ${division.name.toLowerCase()}` : "View division"}{" "}
              <Icon name="arrowRight" className="size-[1.1rem]" />
            </TextLink>
          </SectionHeading>
          <BrowseCards
            columns={4}
            arrow
            items={related.map((item) => ({
              title: item.name,
              href: item.href,
              image: item.image,
            }))}
          />
        </div>
      </section>
      <Credentials />
      <ResourcesSupport context={category.name} />
      <CtaBand context={category.name} />
    </CapacityProvider>
  );
}
