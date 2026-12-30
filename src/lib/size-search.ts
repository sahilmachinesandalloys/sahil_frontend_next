import { workpieces } from "@/data/workpieces";
import { withCommas } from "@/lib/names";
import { routes } from "@/lib/routes";

export interface SizeOption {
  label: string;
  note: string;
  href: string;
}

const NUMBER = String.raw`(\d+(?:[.,]\d+)*)`;
const SIZE = new RegExp(
  String.raw`(?:ø\s*)?${NUMBER}\s*(mm|cm|m|millimet(?:er|re)s?|centimet(?:er|re)s?|met(?:er|re)s?)\b`,
  "i",
);

/** Words people use for a part or machine, with the workpiece of "Find by workpiece" it belongs to. */
const subjects: [RegExp, workpiece: number, operation?: number][] = [
  [/\b(vtm|turn[ -]?mill)/i, 0, 1],
  [/\b(vtl|ring|flange|vertical|casing|disc|pulley)/i, 0],
  [/\b(shaft|lathe)/i, 1],
  [/\b(housing|boring)/i, 2],
  [/\broll/i, 4],
  [/\b(plate|bed|gantry|milling)/i, 5],
];

const toMillimetres = (text: string, unit: string) => {
  // "3,500" is a thousand; "3,5" is a decimal.
  const value = Number(text.replace(/,(?=\d{3}(\D|$))/g, "").replace(",", "."));
  const factor = /^(mm|milli)/i.test(unit) ? 1 : /^c/i.test(unit) ? 10 : 1000;
  return Math.round(value * factor);
};

/**
 * Reads a size in a search such as "VTL 3 metre" or "ring 3500 mm".
 * Gives links that open "Find by workpiece" with that size filled in.
 */
export function sizeOptions(query: string): SizeOption[] {
  const match = SIZE.exec(query);
  if (!match) return [];
  const size = toMillimetres(match[1], match[2]);
  if (!(size > 0)) return [];

  const rest = query.replace(match[0], " ").trim();
  const subject = subjects.find(([words]) => words.test(rest));
  // Other words, such as an office or a service, are not about a workpiece.
  if (rest && !subject) return [];
  const [, part, place = 0] = subject ?? [null, 0];
  const { name, operations } = workpieces[part];
  const operation = operations[place];
  const link = `${routes.findByWorkpiece}?choice=${part}-${place}&need=${size}`;
  const text = `${withCommas(String(size))} mm`;
  const note = `${name} · ${operation.name}`;

  if (operation.requirements[0] === "diameter")
    return [
      { label: `Turning diameter ${text}`, note, href: link },
      { label: `Table diameter ${text}`, note, href: `${link}&by=table` },
    ];
  const fields = { swing: "Swing over slide", x: "X travel", bore: "Bore diameter" } as Record<string, string>;
  const first = fields[operation.requirements[0]];
  return first ? [{ label: `${first} ${text}`, note, href: link }] : [];
}
