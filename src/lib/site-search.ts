import type { Catalogue } from "@/types/catalogue";

/** Tabs of the search page, in order. "All" comes first. */
export const searchGroups = ["All", "Models", "Machine families", "Industries", "Resources"] as const;
export type SearchGroup = Exclude<(typeof searchGroups)[number], "All">;

export interface SearchHit {
  title: string;
  /** Second line, e.g. the family and division. */
  text: string;
  href: string;
}

/** A family, industry or page that can be found. */
export interface SearchEntry extends SearchHit {
  group: SearchGroup;
  /** More words that find it. */
  words?: string;
  /** Other names, such as "ATC". A full match comes first. */
  aliases?: string[];
}

/** Letters and digits only: "CNC VTL-1000" becomes "cncvtl1000". */
export const compact = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Separate words, also between letters and digits: "gm40" becomes "gm 40". */
const wordsOf = (text: string) =>
  text
    .toLowerCase()
    .replace(/([a-z])(\d)/g, "$1 $2")
    .replace(/(\d)([a-z])/g, "$1 $2")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Something with a name that `findByName` can find. */
export interface NamedRow {
  /** Full names, in `compact` form. */
  names: string[];
  /** All words that may be searched, in `compact` form. */
  key: string;
}

/** Rows that contain the typed text. A full name shows only that row. */
export function findByName<Row extends NamedRow>(rows: Row[], query: string): Row[] {
  const typed = query.trim();
  if (!typed) return rows;
  const key = compact(typed);
  if (!key) return [];
  const exact = rows.filter((row) => row.names.includes(key));
  if (exact.length) return exact;
  const parts = typed.split(/\s+/).map(compact);
  return rows.filter((row) => row.key.includes(key) || parts.every((part) => row.key.includes(part)));
}

/** Every model with the words that find it. */
export function modelRows({ divisions, categories, families, models }: Catalogue) {
  const names = new Map([...divisions, ...categories, ...families].map(({ id, name }) => [id, name]));
  return models.map((model) => {
    const { code, title, familyId, divisionId, href } = model;
    const family = families.find(({ id }) => id === familyId)!;
    const text = `${family.name} · ${names.get(divisionId)}`;
    const all = [code, title, family.name, names.get(family.categoryId), names.get(divisionId)];
    return {
      model,
      hit: { title: code, text, href },
      names: [code, `${code} ${title}`].map(compact),
      key: compact(all.join(" ")),
    };
  });
}

/** Models of the catalogue. A full code shows only that model. */
export const findCatalogueModels = (catalogue: Catalogue, query: string): SearchHit[] =>
  findByName(modelRows(catalogue), query).map(({ hit }) => hit);

/** Families, industries and pages. Every typed word must begin a word of the entry. */
export function findEntries(entries: SearchEntry[], query: string): SearchHit[] {
  const typed = wordsOf(query);
  if (query.trim() && !typed) return [];
  const words = typed.split(" ").filter(Boolean);

  const rank = ({ title, aliases = [] }: SearchEntry, key: string) =>
    [title, ...aliases].some((name) => wordsOf(name) === typed) ? 0 : key.startsWith(typed) ? 1 : 2;

  return entries
    .map((entry) => ({
      entry,
      key: wordsOf([entry.title, entry.text, entry.words, ...(entry.aliases ?? [])].join(" ")),
    }))
    .filter(({ key }) =>
      words.every((word) =>
        key.split(" ").some((other) => (/^\d+$/.test(word) ? other === word : other.startsWith(word))),
      ),
    )
    .map(({ entry, key }) => ({ entry, rank: typed ? rank(entry, key) : 0 }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ entry }) => entry);
}
