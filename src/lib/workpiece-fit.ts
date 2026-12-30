import { requirements, type Operation, type Requirement } from "@/data/workpieces";
import type { SpecList } from "@/lib/compare";
import type { ToolModel } from "@/types/catalogue";

interface Limit {
  min: number;
  max: number;
  /** Value as printed in the catalogue. */
  text: string;
}

export interface Candidate {
  model: ToolModel;
  /** One for each requirement. Null when the catalogue has no clear value. */
  limits: (Limit | null)[];
}

const VALUE = /^(?:up to )?(\d+(?:\.\d+)?(?:\s*[–/-]\s*\d+(?:\.\d+)?)*)\s*(kg|mm|t)$/i;

/** Reads values such as "1000 / 1500 mm", "300–900 mm" and "3 t". */
function readLimit(specs: SpecList, { spec, unit, range }: Requirement): Limit | null {
  const text = specs.find(([label]) => spec.test(label))?.[1];
  const match = text ? VALUE.exec(text) : null;
  if (!text || !match) return null;
  const factor = match[2] === unit ? 1 : unit === "kg" && match[2] === "t" ? 1000 : 0;
  if (!factor) return null;
  const values = match[1].split(/[–/-]/).map((value) => Number(value) * factor);
  return { min: range && /[–-]/.test(match[1]) ? Math.min(...values) : 0, max: Math.max(...values), text };
}

/**
 * Models that reach every entered value, smallest first. Each limit is checked on its own,
 * so the list is a start for the engineers and not proof that a complete setup fits.
 */
export function findCandidates(
  models: ToolModel[],
  operation: Operation,
  values: string[],
  specsOf: (model: ToolModel) => SpecList,
): Candidate[] {
  const { families, code = "" } = operation;
  return models
    .filter((model) => families.includes(model.familyId) && model.code.startsWith(code))
    .map((model) => {
      const specs = specsOf(model);
      return { model, limits: operation.requirements.map((id) => readLimit(specs, requirements[id])) };
    })
    .filter(({ limits }) =>
      limits.every((limit, i) => !values[i] || (limit && +values[i] >= limit.min && +values[i] <= limit.max)),
    )
    .sort((a, b) => (a.limits[0]?.max ?? Infinity) - (b.limits[0]?.max ?? Infinity));
}
