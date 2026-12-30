import type { IconName } from "@/components/ui/icon";
import { getModel, hrefOf, toCard } from "@/lib/catalogue";
import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";

export interface HeroSlide {
  label: string;
  shortLabel: string;
  thumb: string;
  image: string;
  imageAlt: string;
  /** Index of the matching photo in the shop-floor gallery. */
  photo?: { index: number; label: string };
  eyebrow: string;
  title: [string, string];
  titleHref?: string;
  text: string;
  cta: NavLink;
  extra?: NavLink;
}

export const heroSlides: HeroSlide[] = [
  {
    label: "Manufacturing",
    shortLabel: "Factory",
    thumb: "/images/home/hero-manufacturing.jpg",
    image: "/images/home/hero-manufacturing.jpg",
    imageAlt: "CNC VTL 5000 · Vertical turning lathe on the shop floor",
    photo: { index: 0, label: "CNC VTL 5000" },
    eyebrow: "Made in Batala, India / Since 1965",
    title: ["CNC machine tools", "for heavy industry"],
    titleHref: routes.makeInIndia,
    text: "From turbine rings to railway wheelsets, choose a machine by component, operation or model.",
    cta: { label: "Explore machines", href: routes.machines },
    extra: { label: "Find a machine by part →", href: routes.findByWorkpiece },
  },
  {
    label: "Vertical turning",
    shortLabel: "Turning",
    thumb: "/images/home/thumb-vertical-turning.jpg",
    image: "/images/home/hero-vertical-turning.jpg",
    imageAlt: "CNC VTL 4000 · Vertical turning lathe on the shop floor",
    photo: { index: 1, label: "CNC VTL 4000" },
    eyebrow: "Vertical turning / CNC VTL",
    title: ["Built around", "the workpiece"],
    text: "Compare table sizes, turning diameters and drive options for your largest components.",
    cta: { label: "Explore CNC lathes", href: hrefOf("f0-0-0") },
  },
  {
    label: "Application engineering",
    shortLabel: "Engineering",
    thumb: "/images/home/thumb-application-engineering.jpg",
    image: "/images/home/hero-application-engineering.jpg",
    imageAlt: "",
    eyebrow: "Application engineering",
    title: ["From drawing", "to process"],
    text: "Plan the setup, tooling and sequence of cuts with an applications engineer.",
    cta: { label: "Application engineering", href: routes.applicationEngineering },
  },
];

export const quickLinks: (NavLink & { icon: IconName })[] = [
  { label: "Product range", href: routes.products, icon: "grid" },
  { label: "Machine selector", href: routes.findByWorkpiece, icon: "tune" },
  { label: "Catalogues", href: routes.catalogues, icon: "download" },
  { label: "CARE & Service", href: routes.care, icon: "gear" },
];

export const workpieces: (NavLink & { image: string })[] = [
  { label: "Rings and flanges", href: hrefOf("c0-0"), image: "/images/home/workpiece-rings.webp" },
  { label: "Shafts and rolls", href: hrefOf("c0-1"), image: "/images/home/workpiece-shafts.webp" },
  { label: "Plates and beds", href: hrefOf("c1-1"), image: "/images/home/workpiece-plates.webp" },
  { label: "Housings and bores", href: hrefOf("c2-0"), image: "/images/home/workpiece-housings.webp" },
];

/** Tabs of the "Explore by machine type" section: [model id, spec label, spec value]. */
export const showcaseTabs = [
  {
    label: "Featured",
    link: { label: "View all machines", href: routes.machines },
    models: [
      ["m3-0-0-1-0", "Chuck diameter", "1500 mm"],
      ["m1-0-0-2-0", "X travel", "8000 mm"],
      ["m2-1-0-2-0", "Spindle diameter", "160 mm"],
      ["m3-1-0-0-0", "Swing over bed", "1000 mm"],
    ],
  },
  {
    label: "Turning",
    link: { label: "Explore Turning Machines", href: hrefOf("d0") },
    models: [
      ["m0-0-0-0-0", "Table diameter", "1000 mm"],
      ["m0-1-0-1-0", "Swing over bed", "1500 mm"],
      ["m0-1-1-2-0", "Swing over bed", "2000 mm"],
      ["m0-2-0-0-1", "Swing over bed", "3000 mm"],
    ],
  },
  {
    label: "Milling",
    link: { label: "Explore Milling Machines", href: hrefOf("d1") },
    models: [
      ["m1-0-0-2-0", "X travel", "8000 mm"],
      ["m1-1-1-1-0", "X travel", "6000 mm"],
      ["m1-2-2-1-0", "X travel", "1200 mm"],
      ["m1-2-3-2-0", "X travel", "2200 mm"],
    ],
  },
  {
    label: "Boring",
    link: { label: "Explore Boring Machines", href: hrefOf("d2") },
    models: [
      ["m2-0-0-1-0", "Spindle diameter", "130 mm"],
      ["m2-1-0-2-0", "Spindle diameter", "160 mm"],
      ["m2-0-0-3-0", "Spindle diameter", "200 mm"],
      ["m2-1-0-0-0", "Spindle diameter", "110 mm"],
    ],
  },
  {
    label: "Turn-mill",
    link: { label: "Explore Turn Mill Machines", href: hrefOf("d3") },
    models: [
      ["m3-0-0-1-0", "Chuck diameter", "1500 mm"],
      ["m3-0-1-2-0", "Turning diameter", "1500 mm"],
      ["m3-1-0-0-0", "Swing over bed", "1000 mm"],
      ["m3-0-0-4-0", "Chuck diameter", "3000 mm"],
    ],
  },
  {
    label: "Railway",
    link: { label: "Explore Railway Machines", href: hrefOf("d4") },
    models: [
      ["m4-0-1-0-0", "Main motor", "2 × 55 kW"],
      ["m4-0-2-0-0", "Main drive", "4 × 15 kW"],
      ["m4-1-0-0-0", "Main motor", "40 kW"],
      ["m4-3-0-0-0", "X travel", "7000 mm"],
    ],
  },
  {
    label: "Industrial castings",
    link: { label: "Explore Industrial Castings", href: hrefOf("d5") },
    models: [
      ["m5-0-0-0-0", "Material grades", "FG 220 / FG 260 / FG 300"],
      ["m5-0-1-0-0", "Material grades", "FG 220 / FG 260 / FG 300"],
      ["m5-0-2-0-0", "Material grades", "FG 220 / FG 260 / FG 300"],
    ],
  },
].map((tab) => ({ ...tab, models: tab.models.map((row) => toCard(row as [string, string, string])) }));

export type ShowcaseTab = (typeof showcaseTabs)[number];

export const featuredModel = {
  ...getModel("m0-0-0-2-0"),
  eyebrow: "CNC vertical turning",
  text: "Check your workpiece against the table size, turning diameter and load. Compare the available drives and neighbouring sizes.",
  specs: [
    { label: "Table diameter", value: "2000 mm" },
    { label: "Max. turning diameter", value: "2500 mm" },
    { label: "Working height", value: "1500 / 2000 mm" },
    { label: "Max. job load", value: "6 t" },
  ],
  compareHref: hrefOf("f0-0-0"),
};

const shopPhoto = (id: string, type: string, specs: [string, string][]) => ({
  ...getModel(id),
  type,
  specs: specs.map(([label, value]) => ({ label, value })),
});

export const shopFloorPhotos = [
  shopPhoto("m0-0-0-6-0", "CNC · Ram type", [
    ["Table diameter", "5000 mm"],
    ["Max. turning diameter", "6000 mm"],
  ]),
  shopPhoto("m0-0-0-5-0", "CNC · Ram type", [
    ["Table diameter", "4000 mm"],
    ["Max. turning diameter", "5000 mm"],
  ]),
  shopPhoto("m4-3-0-0-0", "Railway machining", [
    ["Table size", "7000 × 3000 mm"],
    ["X axis travel", "7000 mm"],
  ]),
  shopPhoto("m0-0-1-2-0", "Conventional", [
    ["Table diameter", "2000 mm"],
    ["Max. turning diameter", "2500 mm"],
  ]),
  shopPhoto("m0-0-1-1-0", "Conventional", [
    ["Table diameter", "1500 mm"],
    ["Max. turning diameter", "2000 mm"],
  ]),
  shopPhoto("m0-0-1-0-0", "Conventional", [
    ["Table diameter", "1000 mm"],
    ["Max. turning diameter", "1500 mm"],
  ]),
];

export type ShopFloorPhoto = (typeof shopFloorPhotos)[number];

export const companyStats = [
  { value: "1965", label: "Year established", countFrom: 1900 },
  { value: "5,000+", label: "Machine installations" },
  { value: "20+", label: "Countries served" },
  { value: "350+", label: "Engineering experts" },
];

export const industryCards = [
  { title: "Railways", href: routes.railways, image: "/images/home/railways.jpg" },
  { title: "Heavy-duty machining", href: routes.heavyDuty, image: "/images/home/heavy-duty.jpg" },
  { title: "Process integration", href: routes.processIntegration, image: "/images/home/process-integration.jpg" },
];

export const partGuides = [
  {
    title: "Rings & flanges",
    text: "Turn the face and bore, then check whether the bolt circle can be drilled in the same setup.",
    links: [
      { label: "Vertical turning", href: hrefOf("f0-0-0") },
      { label: "Read the setup guide", href: routes.setupGuide },
    ],
  },
  {
    title: "Shafts & rolls",
    text: "Compare the turning length with the distance between centres. Allow space for a steady rest and tooling.",
    links: [
      { label: "Horizontal turning", href: hrefOf("c0-1") },
      { label: "Heavy-duty machining", href: routes.heavyDuty },
    ],
  },
  {
    title: "Gearbox housings",
    text: "Check tool reach and fixture clearance for bearing seats on opposite walls of a casting.",
    links: [
      { label: "Boring machines", href: hrefOf("d2") },
      { label: "Explore the case study", href: routes.gearboxCaseStudy },
    ],
  },
  {
    title: "Railway wheelsets",
    text: "Choose a surface or underfloor wheel lathe according to how the wheelset reaches the machine.",
    links: [
      { label: "Wheel lathes", href: hrefOf("c4-0") },
      { label: "Railway applications", href: routes.railways },
    ],
  },
];

export const stories = [
  {
    eyebrow: "Machine video",
    title: "Ø40 mm U-drilling on a vertical turn mill",
    href: routes.machiningFilm,
    image: "/images/home/process-integration.jpg",
  },
  {
    eyebrow: "News & Insights",
    title: "One setup or two? Planning a turned flange",
    href: routes.setupGuide,
    image: "/images/home/thumb-vertical-turning.jpg",
  },
  {
    eyebrow: "CNC Academy",
    title: "How does a vertical turning lathe work?",
    href: routes.verticalTurningLesson,
    image: "/images/home/gear-turning.jpg",
  },
];
