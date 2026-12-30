import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CompareModels } from "@/components/product/compare-models";
import { ModelTile } from "@/components/product/model-tile";
import { RangeExplorer } from "@/components/product/range-explorer";
import { Credentials } from "@/components/sections/credentials";
import { CardStrip } from "@/components/sections/card-strip";
import { CtaBand } from "@/components/sections/cta-band";
import { LinkStrip } from "@/components/sections/link-strip";
import { PageHero, isDark } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { divisionLook, featuredModels } from "@/data/products";
import {
  catalogue,
  categoriesIn,
  familiesIn,
  getCopy,
  getDivision,
  getModel,
  getSpecs,
  modelsIn,
  slugOf,
} from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ division: string }> };

// All six divisions are built in advance; any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => catalogue.divisions.map((d) => ({ division: slugOf(d.href) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const division = getDivision((await params).division);
  if (!division) return {};
  return {
    title: division.name,
    description: getCopy(division.id).intro,
    alternates: { canonical: division.href },
  };
}

const plural = (count: number) => `${count} ${count === 1 ? "model" : "models"}`;

export default async function DivisionPage({ params }: Props) {
  const division = getDivision((await params).division);
  if (!division) notFound();

  const look = divisionLook[division.id];
  const dark = isDark(look.tone);
  const categories = categoriesIn(division.id);
  const families = familiesIn(division.id);
  const familyNames = new Map(families.map((family) => [family.id, family.name]));

  return (
    <>
      <Breadcrumbs
        parents={[
          { label: "Products", href: routes.products },
          { label: "Machines", href: routes.machines },
        ]}
        current={{ label: division.name, href: division.href }}
      />
      <PageHero
        tone={look.tone}
        flip={look.flip}
        photo={look.photoWidth}
        eyebrow="SURAJ machines"
        title={[division.name]}
        text={getCopy(division.id).intro}
        actions={
          <>
            <Button href="#range" className="max-md:px-3.5! max-md:text-[13px]!">
              Explore Machines
            </Button>
            <EnquiryButton
              variant={dark ? "ghost" : "outline"}
              label="Request quotation"
              className={cn("px-3! text-[13px]! md:px-3! md:text-sm!", !dark && "border-ink!")}
              context={division.name}
            />
            <Link
              href={routes.catalogues}
              className="inline-flex min-h-8 items-center gap-1.5 text-sm font-bold hover:underline"
            >
              <Icon name="download" className="size-4" /> Catalogue
            </Link>
            <a
              href="#range"
              className="flex min-h-8 items-center border-b border-current text-sm font-bold hover:text-brand-dark"
            >
              {plural(modelsIn(division.id).length)} ↓
            </a>
          </>
        }
      >
        <div
          className={cn(
            "relative flex min-h-[175px] items-end px-2 pb-2 pt-[70px] md:min-h-[clamp(230px,18.5vw,24rem)] md:p-[18px]",
            look.bleed,
          )}
        >
          <Image src={look.hero} alt="" fill preload sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
          <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#0a1d2c]/75 to-transparent" />
          <ul className="relative grid w-full grid-cols-2 gap-1">
            {categories.map((category, i) => (
              <li
                key={category.id}
                className={cn(i === categories.length - 1 && categories.length % 2 === 1 && "col-span-2")}
              >
                <Link
                  href={category.href}
                  className="group flex h-full min-h-[42px] items-center justify-between gap-2.5 rounded-md border-l-4 border-brand bg-white p-[9px] text-xs font-bold leading-[1.28] text-ink md:px-[13px] md:text-sm md:leading-[1.28] hover:text-brand-dark"
                >
                  {category.name}
                  <Icon name="arrowRight" className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </PageHero>

      <LinkStrip
        eyebrow="SURAJ range"
        title="Compare machine categories"
        items={categories.map((category) => ({
          title: category.name,
          note: plural(category.count),
          href: category.href,
          image: category.image,
        }))}
      />
      <CompareModels families={families} />

      <section className="section-y bg-mist">
        <div className="wrap">
          <SectionHeading title="Featured machines" bar className="mb-4" />
          <RevealGroup className="grid grid-cols-2 gap-2.5 md:gap-3.5 lg:grid-cols-4">
            {featuredModels[division.id].map((id) => {
              const model = getModel(id);
              return (
                <RevealItem key={id} from="tilt">
                  <ModelTile model={{ ...model, specs: getSpecs(id, 2) }} family={familyNames.get(model.familyId)} />
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <section className="section-y">
        <div className="wrap">
          <SectionHeading title="Machine categories" bar className="mb-4" />
          <CardStrip
            items={categories.map((category) => ({
              title: category.name,
              text: `${category.count} entries`,
              href: category.href,
              image: category.image,
            }))}
          />
        </div>
      </section>

      <RangeExplorer
        name={division.name}
        categories={categories.map(({ id, name }) => ({ id, name }))}
        families={families}
      />
      <Credentials />
      <ResourcesSupport context={division.name} />
      <CtaBand context={division.name} />
    </>
  );
}
