import type { DocumentFamily } from "@/lib/document-library";
import { findNames } from "@/lib/match";
import type { Catalogue, MachineModel } from "@/types/catalogue";

export interface ModelMatch extends MachineModel {
  family: string;
}

const normalise = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/**
 * True when the text contains every typed word.
 * Codes may also be typed without spaces, so "gm40" finds "GM 40".
 */
export function matches(text: string, query: string): boolean {
  const clean = normalise(text);
  const phrase = normalise(query);
  if (phrase.split(" ").every((word) => clean.includes(word))) return true;
  const typed = phrase.replace(/ /g, "");
  const words = clean.split(" ");
  return words.some((_, i) => words.slice(i).join("").startsWith(typed));
}

export interface Accessory {
  name: string;
  group: string;
  /** Other names people type, such as "ATC". */
  aliases: string[];
}

/** Finds accessories by the start of any word in their name or other names. */
export function searchAccessories(accessories: Accessory[], query: string, limit = 5): Accessory[] {
  const typed = normalise(query);
  if (!typed) return [];
  return accessories
    .filter(({ name, aliases }) => [name, ...aliases].some((text) => ` ${normalise(text)}`.includes(` ${typed}`)))
    .slice(0, limit);
}

/** Finds models whose code, title or family contains every typed word. */
export function searchModels(catalogue: Catalogue, query: string, limit = 5): ModelMatch[] {
  const phrase = normalise(query);
  if (!phrase) return [];
  const families = new Map(catalogue.families.map((f) => [f.id, f.name]));
  const rows = catalogue.models.map((model) => ({ ...model, family: families.get(model.familyId) ?? "" }));

  // Codes that start with the phrase first, then codes that contain it.
  const rank = ({ code }: ModelMatch) => {
    const place = normalise(code).indexOf(phrase);
    return place === 0 ? 0 : place > 0 ? 1 : 2;
  };
  return findNames(rows, ({ code, title, family }) => `${code} ${title} ${family}`, query)
    .toSorted((a, b) => rank(a) - rank(b))
    .slice(0, limit);
}

/** Models of a family that fit the typed text. Empty text finds all. */
export const findModels = (family: DocumentFamily, query: string) =>
  findNames(family.models, ({ search }) => search, query);
