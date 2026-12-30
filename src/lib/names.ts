/** Page titles use the British spelling "Centres" and "Ram-Type"; lists keep the catalogue spelling. */
export const titleName = (name: string) => name.replace(/\bCenters\b/g, "Centres").replace(/\bRam Type\b/g, "Ram-Type");

/** "X Axis Travel" → "X-axis travel", for use inside a sentence. */
export const sentenceCase = (label: string) =>
  label
    .replace(/\b[A-Z](?=[a-z])/g, (letter) => letter.toLowerCase())
    .replace(/^([A-Z]) axis/, "$1-axis")
    .replace(/^[a-z]/, (letter) => letter.toUpperCase());

/** "10000 mm" → "10,000 mm" */
export const withCommas = (value: string) => value.replace(/\d{4,}/g, (n) => Number(n).toLocaleString("en-US"));
