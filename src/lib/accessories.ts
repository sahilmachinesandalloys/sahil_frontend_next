import names from "@/data/accessories.json";
import details from "@/data/accessory-details.json";
import { accessoryHref } from "@/lib/routes";

export interface Accessory {
  name: string;
  group: string;
  /** Other names it can be found by, such as "ATC". */
  aliases: string[];
  href: string;
  description: string;
  photo: string;
  /** What the photo shows when it is not the accessory itself. */
  reference?: string;
  /** What to mention in an enquiry. */
  include: string;
  features: string[];
}

type Details = Omit<Accessory, "name" | "group" | "aliases" | "href">;

export const accessories: Accessory[] = names.map((item) => ({
  ...item,
  ...(details as Record<string, Details>)[item.name],
  href: accessoryHref(item.name),
}));

export const accessoryGroups = [...new Set(accessories.map(({ group }) => group))];

/** What a card in a list shows. The photo is left out when it only shows a similar product. */
export type AccessoryListing = Pick<Accessory, "name" | "group" | "aliases" | "href"> & { photo?: string };

export const listingOf = ({ name, group, aliases, href, photo, reference }: Accessory): AccessoryListing => ({
  name,
  group,
  aliases,
  href,
  photo: reference ? undefined : photo,
});

/** Up to three others of the same group. */
export const relatedTo = (accessory: Accessory) =>
  accessories.filter(({ name, group }) => group === accessory.group && name !== accessory.name).slice(0, 3);
