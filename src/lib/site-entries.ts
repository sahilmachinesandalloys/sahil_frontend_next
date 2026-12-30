import accessories from "@/data/accessories.json";
import { siteSections } from "@/data/site-map";
import { catalogue, getCategory, getDivisionById } from "@/lib/catalogue";
import { industries } from "@/lib/industries";
import { accessoryHref, routes } from "@/lib/routes";
import type { SearchEntry } from "@/lib/site-search";

/** The search page itself and the private accounts are not results. */
const hidden: string[] = [routes.search, routes.account];

const pages: SearchEntry[] = siteSections
  .filter(({ title }) => title !== "Industries")
  .flatMap(({ title, links }) =>
    links
      .filter(({ href }) => !hidden.some((start) => href.startsWith(start)))
      .map(({ label, href }) => ({ group: "Resources" as const, title: label, text: title, href })),
  );

/** Everything the search page finds besides the models, each address once. */
export const siteEntries: SearchEntry[] = [
  ...catalogue.families.map(({ name, divisionId, categoryId, href }) => ({
    group: "Machine families" as const,
    title: name,
    text: getDivisionById(divisionId).name,
    words: getCategory(categoryId).name,
    href,
  })),
  ...industries.map(({ name, href }) => ({ group: "Industries" as const, title: name, text: "Industries", href })),
  ...pages,
  { group: "Resources" as const, title: "Cookie preferences", text: "Legal", href: routes.cookiePreferences },
  ...accessories.map(({ name, group, aliases }) => ({
    group: "Resources" as const,
    title: name,
    text: group,
    words: "Machine accessories",
    aliases,
    href: accessoryHref(name),
  })),
].filter(({ href }, i, all) => all.findIndex((entry) => entry.href === href) === i);
