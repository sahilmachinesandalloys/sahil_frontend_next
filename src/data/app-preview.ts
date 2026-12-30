import type { IconName } from "@/components/ui/icon";
import { routes } from "@/lib/routes";

/** Main screens, in the order of the bar at the bottom of the phone. */
export const appTabs: { id: string; label: string; icon: IconName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "machines", label: "Machines", icon: "machine" },
  { id: "saved", label: "Saved", icon: "bookmark" },
  { id: "care", label: "CARE", icon: "headset" },
  { id: "more", label: "More", icon: "menu" },
];

export const screenTitles: Record<string, string> = {
  home: "Home",
  machines: "Machines",
  saved: "Saved",
  care: "CARE",
  more: "More",
  search: "Find a model",
  apps: "Applications",
  catalogues: "Catalogues",
};

/** Parts on the Applications screen. The screen of each is `use0`, `use1` and so on. */
export const appUses = [
  {
    industry: "Railways",
    part: "Wheelset",
    operation: "Reprofile both treads",
    familyId: "f4-0-0",
    image: "/images/menu/rail.jpg",
    href: routes.railways,
  },
  {
    industry: "Automotive",
    part: "Gear blank",
    operation: "Turn faces and bore",
    familyId: "f0-0-2",
    image: "/images/menu/gear.jpg",
    href: "/industries/automotive/",
  },
  {
    industry: "Oil & Gas",
    part: "Casing joint",
    operation: "Turn ends and cut threads",
    familyId: "f0-4-0",
    image: "/images/menu/oil.jpg",
    href: "/industries/oil-and-gas/",
  },
  {
    industry: "Pumps & Valves",
    part: "Valve body",
    operation: "Bore seats and machine ports",
    familyId: "f2-0-0",
    image: "/images/menu/ring.jpg",
    href: "/industries/pumps-and-valves/",
  },
  {
    industry: "Renewable Energy",
    part: "Tower flange",
    operation: "Turn mating faces",
    familyId: "f0-0-3",
    image: "/images/menu/heavy.jpg",
    href: "/industries/renewable-energy/",
  },
];

/** Model on the home screen. */
export const featuredApp = {
  id: "m0-0-0-2-0",
  code: "CNC VTL 2000",
  text: "Vertical turning",
  image: "/images/machines/cnc-vtl-2000.jpg",
};

export const divisionPhotos: Record<string, string> = {
  d0: "/images/products/turning.jpg",
  d1: "/images/products/milling.jpg",
  d2: "/images/products/boring.jpg",
  d3: "/images/products/turn-mill.jpg",
  d4: "/images/products/railway.jpg",
  d5: "/images/products/castings.jpg",
};

export const journeys = [
  { screen: featuredApp.id, title: "Choose a machine", text: "Open CNC VTL 2000, save it and check the Saved tab." },
  { screen: "apps", title: "Start with a component", text: "Select Wheelset, then choose a surface wheel lathe." },
  { screen: "care", title: "Request support", text: "Follow a CARE service to its website enquiry." },
];

/** Notes of models whose values need more than the standard remark. */
const specNotes = [
  {
    note: "Preview specifications. Drive and height options vary. Engineering must confirm horizontal travel.",
    models: ["m0-0-0-0-0", "m4-0-3-1-0", "m0-0-0-2-0", "m0-0-0-5-0", "m0-0-0-6-0", "m0-0-0-7-0"],
  },
  {
    note: "Standard turning diameter and load. Confirm working height, horizontal travel and combined capacity with Engineering.",
    models: ["m0-0-0-3-0"],
  },
  {
    note: "Standard turning diameter, load and height options. Confirm the combined capacity and horizontal travel with Engineering.",
    models: ["m0-0-0-4-0"],
  },
];

/** Remark under the values of a model. */
export const specNote = (id: string) =>
  specNotes.find(({ models }) => models.includes(id))?.note ??
  "Preview specifications. Confirm the selected configuration with Sahil Engineering.";
