import { countryHref } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";

/** Export destinations in the order they are shown. */
const regions: [region: string, countries: string[]][] = [
  ["Middle East", ["Saudi Arabia"]],
  ["South Asia", ["India", "Bangladesh", "Sri Lanka"]],
  ["Middle East", ["UAE", "Oman", "Qatar"]],
  ["Europe", ["Germany", "Italy", "Poland", "United Kingdom", "France"]],
  ["North America", ["USA", "Canada", "Mexico"]],
  ["Southeast Asia", ["Vietnam", "Indonesia", "Thailand", "Malaysia"]],
  ["East Asia", ["Japan", "South Korea", "Taiwan"]],
  ["Africa", ["Egypt", "South Africa", "Morocco", "Kenya"]],
  ["South America", ["Brazil", "Chile", "Argentina", "Peru"]],
  ["Oceania", ["Australia", "New Zealand"]],
];

/** Two-letter country codes, for the flags. */
const codes: Record<string, string> = {
  "Saudi Arabia": "SA",
  India: "IN",
  Bangladesh: "BD",
  "Sri Lanka": "LK",
  UAE: "AE",
  Oman: "OM",
  Qatar: "QA",
  Germany: "DE",
  Italy: "IT",
  Poland: "PL",
  "United Kingdom": "GB",
  France: "FR",
  USA: "US",
  Canada: "CA",
  Mexico: "MX",
  Vietnam: "VN",
  Indonesia: "ID",
  Thailand: "TH",
  Malaysia: "MY",
  Japan: "JP",
  "South Korea": "KR",
  Taiwan: "TW",
  Egypt: "EG",
  "South Africa": "ZA",
  Morocco: "MA",
  Kenya: "KE",
  Brazil: "BR",
  Chile: "CL",
  Argentina: "AR",
  Peru: "PE",
  Australia: "AU",
  "New Zealand": "NZ",
};

/** Flag as an emoji: every letter of the code becomes a flag letter. */
export const flagOf = (country: string) =>
  String.fromCodePoint(...[...codes[country]].map((letter) => letter.charCodeAt(0) + 0x1f1a5));

export const countries: NavLink[] = regions.flatMap(([group, names]) =>
  names.map((label) => ({ label, group, href: countryHref(label) })),
);
