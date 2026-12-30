import { countries, flagOf } from "@/data/countries";
import data from "@/data/markets.json";
import { catalogue, familiesIn, getFamily, modelsIn, seriesOf, slugOf } from "@/lib/catalogue";
import { industries, pickerFamily } from "@/lib/industries";
import { countryHref, routes } from "@/lib/routes";
import type { Family } from "@/types/catalogue";

export interface MarketCard {
  title: string;
  href: string;
  /** Region, machine division or industry group. */
  group: string;
  text?: string;
  image?: string;
  /** Shows a machine cut-out whole. */
  whole?: boolean;
  flag?: string;
  /** More words for the search. */
  keywords?: string;
}

const uses: Record<string, string> = data.uses;
const regions: Record<string, { families: string[]; picker: string[]; industries: string[] }> = data.regions;

/** What a family is used for, e.g. "Vertical turning and facing of heavy circular workpieces". */
export const useOf = (familyId: string) => uses[familyId];
export const divisionOf = (family: Family) => catalogue.divisions.find(({ id }) => id === family.divisionId)!.name;

/** Headings write "Ram-Type" and "Centres". */
export const marketTitle = (name: string) => name.replace("Ram Type", "Ram-Type").replace("Centers", "Centres");

/* Addresses */
export const familyMarketHref = (family: Family) => `${routes.machineMarkets}${slugOf(family.href)}/`;
export const countryFamilyHref = (country: string, family: Family) => `${countryHref(country)}${slugOf(family.href)}/`;
export const industryMarketHref = (name: string) =>
  `${routes.industryMarkets}${slugOf(industries.find((industry) => industry.name === name)!.href)}/`;
export const industryFamilyHref = (name: string, family: Family) =>
  `${industryMarketHref(name)}${slugOf(family.href)}/`;

/** All countries from A to Z, each with the page about this family. */
export const destinationsFor = (family: Family) =>
  countries
    .map(({ label }) => ({ label, href: countryFamilyHref(label, family) }))
    .sort((a, b) => a.label.localeCompare(b.label, "en"));

/* Look-ups by the last part of the address */
export const findFamily = (slug: string) => catalogue.families.find((family) => slugOf(family.href) === slug);
export const findCountry = (slug: string) => countries.find((country) => slugOf(country.href) === slug);

/** An industry with its machines, the photo of its market page and its page about parts. */
export const marketIndustries = data.industries.map((market) => {
  const { group, highlight, review, href } = industries.find(({ name }) => name === market.name)!;
  return { ...market, group, highlight, review, overview: href, href: industryMarketHref(market.name) };
});
export type MarketIndustry = (typeof marketIndustries)[number];
export const findIndustry = (slug: string) => marketIndustries.find(({ href }) => slugOf(href) === slug);

/** Families and industries suggested for a region. */
export const regionOf = (region: string) => ({
  families: regions[region].families.map(getFamily),
  picker: regions[region].picker,
  industries: regions[region].industries.map((name) => marketIndustries.find((industry) => industry.name === name)!),
});

/** Industries that work with a family. */
export const industriesWith = (familyId: string) =>
  marketIndustries.filter(({ families }) => families.includes(familyId));

export const familyCard = (family: Family, href: string): MarketCard => {
  const [model] = modelsIn(family.id);
  return {
    title: family.name,
    group: divisionOf(family),
    text: useOf(family.id),
    image: model.image,
    whole: true,
    href,
  };
};

/* Cards of the three overview pages */
const firstCountries = ["India", "Bangladesh", "Sri Lanka", "UAE", "Saudi Arabia"];
export const countryCards: MarketCard[] = [
  ...firstCountries.map((name) => countries.find(({ label }) => label === name)!),
  ...countries.filter(({ label }) => !firstCountries.includes(label)),
].map(({ label, href, group }) => ({ title: label, href, group: group!, flag: flagOf(label) }));

export const familyCards: MarketCard[] = catalogue.families.map((family) => ({
  ...familyCard(family, familyMarketHref(family)),
  keywords: modelsIn(family.id)
    .map(({ code }) => code)
    .join(" "),
}));

export const industryCards: MarketCard[] = marketIndustries.map(({ name, href, group, examples, image, families }) => ({
  title: name,
  href,
  group,
  text: examples,
  image,
  keywords: families.map((id) => getFamily(id).name).join(" "),
}));

/** Families for the machine picker. The first one is chosen at the start. */
export const pickerFamilies = (ids: string[], detailsHref?: (family: Family) => string) =>
  ids.map((id) => pickerFamily(id, detailsHref?.(getFamily(id))));

/** Codes, addresses and photos for the banner of a family. */
export const heroModels = (familyId: string) =>
  familiesIn(getFamily(familyId).divisionId)
    .find(({ id }) => id === familyId)!
    .models.map(({ id, code, href, photo }) => ({ id, code, href, photo }));

/** Links to all machines of a family. */
export const machineLinks = (familyId: string) => seriesOf(familyId).map(({ name, href }) => ({ label: name, href }));

export const deliverySteps = [
  { title: "Define the workpiece", text: "List material, weight, finished dimensions and critical tolerances." },
  { title: "Prepare the site", text: "Check power supply, foundation, crane access and the unloading route." },
  {
    title: "Plan delivery",
    text: "Confirm packing, transport, customs responsibilities and commissioning in writing.",
  },
];
