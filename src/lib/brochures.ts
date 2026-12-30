import data from "@/data/brochures.json";
import type { Brochure } from "@/data/product-media";
import { slugOf } from "@/lib/catalogue";

const { documents, models, families } = data as {
  documents: Record<string, { type: string; title: string; pages: number; size: string }>;
  models: Record<string, string>;
  families: Record<string, string>;
};

function toBrochure(slug: string): Brochure {
  const { type, ...document } = documents[slug];
  return {
    ...document,
    label: type,
    href: `/brochures/${slug}.pdf`,
    cover: `/images/brochures/${slug}.jpg`,
  };
}

/** Brochure of a model. Some models share the brochure of their series. */
export const brochureOf = (modelId: string) => toBrochure(models[modelId]);

/** Catalogue of a whole family. Not every family has one. */
export const familyCatalogue = (familyId: string) => (families[familyId] ? toBrochure(families[familyId]) : undefined);

/** Preview list of the models in a division or category. */
export const previewPdf = ({ href }: { href: string }) => `/brochures/${slugOf(href)}-preview.pdf`;
