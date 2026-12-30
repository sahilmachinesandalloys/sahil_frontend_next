import reviewData from "@/data/spec-review.json";
import type { ToolModel } from "@/types/catalogue";

export const CONFIRM = "Confirm with Engineering";

export type SpecList = string[][];

export interface CompareRow {
  label: string;
  values: [string, string];
  /** The two machines have different values. */
  differs: boolean;
  /** Engineering still has to confirm one of the values. */
  verify: boolean;
}

/** Catalogue values that contradict another source, so they are not shown until confirmed. */
const doubtful: Record<string, string[]> = { "m0-0-0-3-0": ["Working height"] };

const sameLabel = (a: string, b: string) => a.toLowerCase().trim() === b.toLowerCase().trim();

/** Value of one specification, or the request to confirm it. */
export function specValue(model: ToolModel, specs: SpecList, label: string) {
  const value = specs.find(([name]) => sameLabel(name, label))?.[1];
  if (!value || /pending|confirm/i.test(value) || doubtful[model.id]?.includes(label)) return CONFIRM;
  return value;
}

/** The same for the short table, which does not show values that Engineering is still reviewing. */
export function quickValue(model: ToolModel, specs: SpecList, label: string) {
  if ((reviewData as Record<string, string[]>)[model.id]?.includes(label)) return "Engineering review";
  return specs.some(([name]) => sameLabel(name, label)) ? specValue(model, specs, label) : "Confirm";
}

/** All rows of the detailed comparison: the machine range first, then every specification of both. */
export function compareRows(first: ToolModel, second: ToolModel, firstSpecs: SpecList, secondSpecs: SpecList) {
  const labels = firstSpecs.map(([label]) => label);
  secondSpecs.forEach(([label]) => {
    if (!labels.some((known) => sameLabel(known, label))) labels.push(label);
  });
  const rows: [string, string, string][] = [
    ["Machine division", first.division, second.division],
    ["Machine family", first.family, second.family],
    ["Model codes", first.code, second.code],
    ...labels.map((label): [string, string, string] => [
      label,
      specValue(first, firstSpecs, label),
      specValue(second, secondSpecs, label),
    ]),
  ];
  return rows.map(([label, a, b]): CompareRow => ({
    label,
    values: [a, b],
    differs: a !== b,
    verify: a === CONFIRM || b === CONFIRM,
  }));
}
