import type {
  Catalogue,
  Category,
  FamilyListing,
  MachineCardData,
  MachineModel,
  Spec,
  ToolModel,
} from "@/types/catalogue";
import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";
import data from "@/data/catalogue.json";
import focusData from "@/data/family-focus.json";
import copy from "@/data/product-copy.json";
import reviewData from "@/data/spec-review.json";
import specData from "@/data/specs.json";

/**
 * Server-side access to the machine catalogue.
 * Client components load it on demand with `useCatalogue` instead.
 */
export const catalogue: Catalogue = data;

const index = new Map([...data.divisions, ...data.categories, ...data.families, ...data.models].map((r) => [r.id, r]));

/** Returns the page address of any division, category, family or model id. */
export function hrefOf(id: string): string {
  const record = index.get(id);
  if (!record) throw new Error(`Unknown catalogue id: ${id}`);
  return record.href;
}

export function getModel(id: string): MachineModel {
  const model = data.models.find((m) => m.id === id);
  if (!model) throw new Error(`Unknown model id: ${id}`);
  return model;
}

export const toCard = ([id, label, value]: readonly [string, string, string]): MachineCardData => ({
  ...getModel(id),
  specs: [{ label, value }],
});

/** Introduction and typical use of a division, category or family. */
interface Copy {
  intro: string;
  use: string;
  /** What a buyer should know before choosing. */
  factors: string[];
  questions?: string[][];
}

export function getCopy(id: string): Copy {
  const entry = (copy as Record<string, Copy>)[id];
  if (!entry) throw new Error(`No copy for: ${id}`);
  return entry;
}

/** Typical workpiece of a family and what to check about it. */
export const getFocus = (familyId: string) =>
  (focusData as Record<string, { label: string; question: string; points: string[] }>)[familyId];

/** Specifications of a model in catalogue order. Values still to be confirmed carry `review`. */
export const getSpecs = (id: string, limit?: number): Spec[] =>
  ((specData as unknown as Record<string, [string, string][]>)[id] ?? []).slice(0, limit).map(([label, value]) => {
    const review = (reviewData as Record<string, string[]>)[id]?.includes(label);
    return review ? { label, value, review } : { label, value };
  });

export const getDivision = (slug: string) => catalogue.divisions.find((d) => d.href.endsWith(`/${slug}/`));
export const slugOf = (href: string) => href.split("/").filter(Boolean).at(-1)!;

export const modelsIn = (id: string) => catalogue.models.filter((m) => m.id.startsWith(`m${id.slice(1)}-`));

/**
 * Rows of a family's model list. Models that the catalogue describes together, such as SWL 22 to 55,
 * share a row that shows the values they have in common.
 */
export function modelRows(familyId: string) {
  const groups = Map.groupBy(modelsIn(familyId), (model) => model.id.slice(0, model.id.lastIndexOf("-")));
  return [...groups.values()].map((models) => {
    const others = models.slice(1).map((model) => getSpecs(model.id));
    const shared = getSpecs(models[0].id).filter((spec) =>
      others.every((specs) => specs.some(({ label, value }) => label === spec.label && value === spec.value)),
    );
    return { name: models.map((model) => model.code).join(" / "), href: models[0].href, specs: shared.slice(0, 2) };
  });
}

export const categoriesIn = (divisionId: string): (Category & { count: number; image: string })[] =>
  catalogue.categories
    .filter((category) => category.divisionId === divisionId)
    .map((category) => {
      const models = modelsIn(category.id);
      return { ...category, count: models.length, image: models[0].image };
    });

export const familiesIn = (divisionId: string): FamilyListing[] =>
  catalogue.families
    .filter((family) => family.divisionId === divisionId)
    .map((family) => ({
      ...family,
      intro: getCopy(family.id).intro,
      models: catalogue.models
        .filter((model) => model.familyId === family.id)
        .map((model) => ({ ...model, specs: getSpecs(model.id, 4) })),
    }));

/** Up to four other machines: the nearest sizes of the family, then one from each family of the category and division. */
export function relatedModels(model: MachineModel): MachineModel[] {
  const family = catalogue.models.filter((item) => item.familyId === model.familyId);
  const distance = (item: MachineModel) =>
    Math.abs(family.findIndex(({ id }) => id === item.id) - family.findIndex(({ id }) => id === model.id));
  const nearest = family
    .filter((item) => item.id !== model.id)
    .toSorted((a, b) => distance(a) - distance(b))
    .slice(0, 4);
  const { categoryId } = getFamily(model.familyId);
  const families = catalogue.families.filter(
    (item) => item.divisionId === model.divisionId && item.id !== model.familyId,
  );
  const others = [
    ...families.filter((item) => item.categoryId === categoryId),
    ...families.filter((item) => item.categoryId !== categoryId),
  ].flatMap((item) => catalogue.models.find(({ familyId }) => familyId === item.id) ?? []);
  return [...family.filter((item) => nearest.includes(item)), ...others].slice(0, 4);
}

/**
 * Models with a finished page. Their family pages are built too, and so is every category page.
 * Every other link opens the temporary "not built yet" page.
 * Once data is dynamic, replace this list with all published models.
 */
const launchedModelIds = ["m0-0-0-0-0", "m0-0-0-4-0", "m1-1-2-0-0", "m4-0-1-0-0"];

export const launchedModels = launchedModelIds.map(getModel);
export const launchedFamilies = catalogue.families.filter((f) => launchedModels.some((m) => m.familyId === f.id));
export const findByHref = <T extends { href: string }>(records: T[], slugs: string[]): T | undefined =>
  records.find((record) => record.href === `/products/machines/${slugs.join("/")}/`);

export const getCategory = (id: string) => catalogue.categories.find((c) => c.id === id)!;
export const getFamily = (id: string) => catalogue.families.find((f) => f.id === id)!;
export const getDivisionById = (id: string) => catalogue.divisions.find((d) => d.id === id)!;

/** Breadcrumb links above a category, family or model page. */
export function productTrail(record: { divisionId: string; categoryId?: string; familyId?: string }): NavLink[] {
  const family = record.familyId ? getFamily(record.familyId) : undefined;
  const categoryId = record.categoryId ?? family?.categoryId;
  const parents = [
    getDivisionById(record.divisionId),
    ...(categoryId ? [getCategory(categoryId)] : []),
    ...(family ? [family] : []),
  ];
  return [
    { label: "Products", href: routes.products },
    { label: "Machines", href: routes.machines },
    ...parents.map(({ name, href }) => ({ label: name, href })),
  ];
}

/** Page with all documents of a division. */
export const catalogueRange = ({ href }: { href: string }) => `${routes.catalogues}${slugOf(href)}/`;

/** Machines of a family by name. Models that share a brochure, such as SWL 22 to 55, are one series. */
export function seriesOf(familyId: string) {
  const groups = Map.groupBy(modelsIn(familyId), (model) => model.id.slice(0, model.id.lastIndexOf("-")));
  return [...groups.values()].map((models) => {
    const [{ code, title, href }] = models;
    const name = models.length > 1 ? title : `${code.replace(" Series", "")} ${title}`;
    return { name, href, codes: models.map((model) => model.code) };
  });
}

/** Every model with its family and division, for the search and planning tools. */
export const toolModels: ToolModel[] = catalogue.models.map((model) => ({
  id: model.id,
  code: model.code,
  title: model.title,
  caption: model.caption,
  familyId: model.familyId,
  family: getFamily(model.familyId).name,
  division: getDivisionById(model.divisionId).name,
  href: model.href,
  image: model.image,
}));
