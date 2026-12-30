import data from "@/data/industries.json";
import { catalogue, familiesIn, getFamily, getFocus, modelsIn, slugOf } from "@/lib/catalogue";
import { brochureOf } from "@/lib/brochures";
import type { PickerFamily } from "@/types/catalogue";
import type { NavLink } from "@/types/navigation";

export interface Workpiece {
  name: string;
  material: string;
  operation: string;
  /** Machine family that suits this part. */
  familyId: string;
  /** What Engineering checks first. */
  check: string;
  /** Banner photo. A part with a photo has a finished page. */
  photo?: string;
}

export interface Industry {
  name: string;
  href: string;
  group: string;
  image: string;
  /** Large photo of the industry page. */
  photo?: string;
  summary: string;
  /** Short line on the banner photo. */
  highlight: string;
  /** Parts linked in the banner. */
  quickParts: string[];
  /** Machine families to choose from, best match first. */
  families: string[];
  /** What the component review starts with. */
  review: string;
  solution: NavLink;
  parts: Workpiece[];
}

/** An industry as shown on its card. */
export interface IndustryCardData extends Pick<Industry, "name" | "href" | "group" | "image"> {
  /** First parts of the industry, in one line. */
  parts: string;
  /** Every word the search looks at: parts, materials, operations and machines. */
  keywords: string;
}

export const industries: Industry[] = data;

/**
 * Industries with a finished page, at least one from each group. Links to the others open the "not built yet" page.
 * To launch an industry: add its `photo` in industries.json, then its name here.
 */
const launched = [
  "Railways",
  "Marine & Shipbuilding",
  "Oil & Gas",
  "General Engineering",
  "Agriculture",
  "Education & Technical Institutions",
];
export const launchedIndustries = industries.filter((industry) => launched.includes(industry.name));

/** Lower case, with every sign turned into a space, so "Oil & Gas" is found by "oil gas". */
export const toKeywords = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Address of the page about one part, e.g. /industries/railways/wheelset-machining/. */
export const partHref = (industry: Industry, part: Workpiece) =>
  `${industry.href}${toKeywords(part.name).replaceAll(" ", "-")}-machining/`;

/** Address of the page about a machine that has no part of its own in this industry. */
export const machineHref = (industry: Industry, familyId: string) =>
  `${industry.href}${slugOf(getFamily(familyId).href)}/`;

/** One part, or one machine, in an industry. */
export interface Application {
  industry: Industry;
  familyId: string;
  href: string;
  part?: Workpiece;
}

/** Finished pages about a part with a photo or about a machine. Links to the others open the "not built yet" page. */
export const launchedApplications: Application[] = launchedIndustries.flatMap((industry) => [
  ...industry.parts
    .filter((part) => part.photo)
    .map((part) => ({ industry, part, familyId: part.familyId, href: partHref(industry, part) })),
  ...industry.families
    .filter((id) => !industry.parts.some((part) => part.familyId === id))
    .map((familyId) => ({ industry, familyId, href: machineHref(industry, familyId) })),
]);

/** A machine family with everything the machine picker needs. */
export function pickerFamily(id: string, detailsHref?: string): PickerFamily {
  const { points, question } = getFocus(id);
  const family = familiesIn(getFamily(id).divisionId).find((item) => item.id === id)!;
  const models = family.models.map((model) => ({ ...model, brochure: brochureOf(model.id) }));
  return { ...family, models, points, question, detailsHref };
}

export const industryGroups = [...new Set(industries.map((industry) => industry.group))];

const familyKeywords = (familyId: string) => {
  const family = catalogue.families.find((item) => item.id === familyId);
  if (!family) throw new Error(`Unknown family id: ${familyId}`);
  const division = catalogue.divisions.find((item) => item.id === family.divisionId);
  const category = catalogue.categories.find((item) => item.id === family.categoryId);
  return [division?.name, category?.name, family.name, ...modelsIn(familyId).map((model) => model.code)].join(" ");
};

export const industryCards = (): IndustryCardData[] =>
  industries.map(({ name, href, group, image, summary, parts }) => ({
    name,
    href,
    group,
    image,
    parts: parts
      .slice(0, 3)
      .map((part) => part.name)
      .join(" · "),
    keywords: toKeywords(
      [
        name,
        summary,
        group,
        ...parts.flatMap((part) => [part.name, part.material, part.operation, familyKeywords(part.familyId)]),
      ].join(" "),
    ),
  }));
