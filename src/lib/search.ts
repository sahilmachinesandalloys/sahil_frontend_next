import type { DocumentFamily } from "@/lib/document-library";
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

  return catalogue.models
    .map((model) => {
      const family = families.get(model.familyId) ?? "";
      const code = normalise(model.code);
      // Codes that start with the phrase first, then codes that contain it.
      const found = matches(`${model.code} ${model.title} ${family}`, phrase);
      const rank = !found ? -1 : code.startsWith(phrase) ? 0 : code.includes(phrase) ? 1 : 2;
      return { rank, match: { ...model, family } };
    })
    .filter((row) => row.rank >= 0)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map((row) => row.match);
}

const compact = (text: string) => normalise(text).replaceAll(" ", "");

/** Stricter than `matches`: the text must contain the whole phrase. Spaces and dashes do not count. */
export const hasPhrase = (text: string, phrase: string) => compact(text).includes(compact(phrase));

/** Models of a family that fit the typed text. Empty text finds all. */
export const findModels = (family: DocumentFamily, query: string) =>
  query.trim() ? family.models.filter(({ search }) => hasPhrase(search, query)) : family.models;
