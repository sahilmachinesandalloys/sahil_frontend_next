/** Letters and digits only: "CNC VTL-1000" becomes "cncvtl1000". */
export const compact = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Separate words, also between letters and digits: "gm40" becomes "gm 40". */
export const wordsOf = (text: string) =>
  text
    .toLowerCase()
    .replace(/([a-z])(\d)/g, "$1 $2")
    .replace(/(\d)([a-z])/g, "$1 $2")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/**
 * How well a product name fits the typed text.
 * - 2: every typed word begins a word of the name, and every number is the same
 * - 1: the same, but a number is only begun, e.g. "VTL 10" while typing "VTL 1000"
 * - 0: no match. "TM 40" is not part of "VTM 4000".
 */
function fit(name: string, typed: string[]): 0 | 1 | 2 {
  const words = wordsOf(name).split(" ");
  let level: 1 | 2 = 2;
  for (const word of typed) {
    if (!words.some((other) => other.startsWith(word))) return 0;
    if (/^\d/.test(word) && !words.includes(word)) level = 1;
  }
  return level;
}

/** Rows whose name fits the typed text. When numbers match exactly, only those rows are returned. */
export function findNames<Row>(rows: Row[], nameOf: (row: Row) => string, query: string): Row[] {
  if (!query.trim()) return rows;
  const typed = wordsOf(query).split(" ").filter(Boolean);
  if (!typed.length) return [];
  const found = rows.map((row) => ({ row, level: fit(nameOf(row), typed) })).filter(({ level }) => level > 0);
  const exact = found.filter(({ level }) => level === 2);
  return (exact.length ? exact : found).map(({ row }) => row);
}
