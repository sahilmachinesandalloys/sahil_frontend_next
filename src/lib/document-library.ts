import type { Brochure } from "@/data/product-media";
import { divisionLook } from "@/data/products";
import { brochureOf, familyCatalogue, previewPdf } from "@/lib/brochures";
import { catalogue, modelsIn } from "@/lib/catalogue";

export interface DocumentModel {
  id: string;
  code: string;
  /** Text that the search looks through. */
  search: string;
  href: string;
  image: string;
  brochure: Brochure;
}

export interface DocumentFamily {
  id: string;
  name: string;
  href: string;
  category: string;
  division: string;
  image: string;
  /** Catalogue of the whole family, when there is one. */
  catalogue?: Brochure;
  models: DocumentModel[];
}

export interface DocumentGroup {
  id: string;
  name: string;
  /** What the group belongs to. */
  note: string;
  href: string;
  image: string;
  /** Address of the PDF. */
  preview: string;
}

/** Families with all their documents, for the whole catalogue or for one division. */
export function documentFamilies(divisionId?: string): DocumentFamily[] {
  const nameOf = (list: { id: string; name: string }[], id: string) => list.find((entry) => entry.id === id)!.name;
  return catalogue.families
    .filter((family) => !divisionId || family.divisionId === divisionId)
    .map(({ id, name, href, categoryId, divisionId }) => {
      const models = modelsIn(id).map((model) => ({
        id: model.id,
        code: model.code,
        search: `${model.code} ${model.title} ${name}`,
        href: model.href,
        image: model.image,
        brochure: brochureOf(model.id),
      }));
      return {
        id,
        name,
        href,
        category: nameOf(catalogue.categories, categoryId),
        division: nameOf(catalogue.divisions, divisionId),
        image: models[0].image,
        catalogue: familyCatalogue(id),
        models,
      };
    });
}

/** Divisions and categories with their preview PDF. */
export const documentGroups = (): DocumentGroup[] => [
  ...catalogue.divisions.map((division) => ({
    id: division.id,
    name: division.name,
    note: "Division",
    href: division.href,
    image: divisionLook[division.id].photo,
    preview: previewPdf(division),
  })),
  ...catalogue.categories.map((category) => ({
    id: category.id,
    name: category.name,
    note: catalogue.divisions.find(({ id }) => id === category.divisionId)!.name,
    href: category.href,
    image: modelsIn(category.id)[0].image,
    preview: previewPdf(category),
  })),
];
