import type { Spec } from "@/types/catalogue";

/** Groups in the order they are shown. A specification belongs to the first one in `order` that matches its name. */
const groups = [
  { title: "Capacity & dimensions", icon: "grid", order: 7, test: /./ },
  { title: "VFD drive", icon: "gear", order: 1, test: /^VFD /i },
  { title: "Servo drive", icon: "gear", order: 2, test: /^Servo /i },
  { title: "Spindle & drive", icon: "gear", order: 5, test: /speed|drive|power|motor|torque|rpm|gearbox/i },
  { title: "Axes & travel", icon: "tune", order: 3, test: /travel|stroke|traverse|feed|movement|axis|axes/i },
  { title: "Tooling & attachments", icon: "gear", order: 4, test: /tool|taper|probes?|atc|chuck type/i },
  {
    title: "Construction & controls",
    icon: "gear",
    order: 6,
    test: /control|construction|grade|guideway|system|hardness|accuracy|standard|material|surface|finish|type|lubrication|structure|coolant/i,
  },
] as const;

export type SpecGroup = { title: string; icon: (typeof groups)[number]["icon"]; specs: Spec[] };

/** "VFD" or "Servo" for a specification of one of the two drives. */
export const driveOf = (label: string) => /^(VFD|Servo) /.exec(label)?.[1];

/** Sorts specifications into the groups shown on a product page. */
export function groupSpecs(specs: Spec[]): SpecGroup[] {
  const ordered = groups.toSorted((a, b) => a.order - b.order);
  const groupOf = (label: string) => ordered.find((group) => group.test.test(label))!.title;
  return groups
    .map(({ title, icon }) => ({ title, icon, specs: specs.filter((spec) => groupOf(spec.label) === title) }))
    .filter((group) => group.specs.length > 0);
}

/** Short specifications for the dark bar under a product photo. Empty when none of them is confirmed. */
export function highlightsOf(specs: Spec[]): Spec[] {
  const short = specs
    .slice(4)
    .filter(
      ({ label, value }) =>
        !driveOf(label) && label.length <= 28 && value.length <= 24 && !/pending|confirm|verify|review/i.test(value),
    )
    .slice(0, 3);
  return short.length > 1 && short.some((spec) => !spec.review) ? short : [];
}

/** Splits "10200 mm" into value and unit. */
export function splitUnit(value: string): { value: string; unit: string } {
  const match = value.match(/^([\d.,–/×x\s-]*\d)\s*(mm²|mm\/min|mm\/rev|mm|m\/min|m|kW|hp|rpm|t|kg|kN|kVA|Nm|V|°|µm)$/);
  return match ? { value: match[1], unit: match[2] } : { value, unit: "" };
}

/** Largest number in a value, used for capacity filters. */
export function largestNumber(value: string | undefined): number | null {
  const numbers = value?.match(/\d[\d,]*(\.\d+)?/g)?.map((n) => Number(n.replaceAll(",", "")));
  return numbers?.length ? Math.max(...numbers) : null;
}

/** "1000 – 3000 mm" for a group of models, or "By model" when values are not single numbers. */
export function specRange(values: (string | undefined)[]): string {
  if (values[0] && values.every((value) => value === values[0])) return values[0];
  const parts = values.map((value) => value?.match(/^(\d+(?:\.\d+)?)\s*(\S+)$/));
  if (parts.some((part) => !part)) return "By model";
  const numbers = parts.map((part) => Number(part![1]));
  const [low, high] = [Math.min(...numbers), Math.max(...numbers)];
  return `${low === high ? low : `${low} – ${high}`} ${parts[0]![2]}`;
}
