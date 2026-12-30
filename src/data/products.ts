import type { HeroTone } from "@/components/sections/page-hero";
import { catalogue, getCopy, modelsIn } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

/** Look of each division page. Text and models come from the catalogue. */
export const divisionLook: Record<
  string,
  {
    tone: HeroTone;
    hero: string;
    photo: string;
    /** Banner photo on the left. */
    flip?: boolean;
    photoWidth?: "half" | "wide";
    /** Lets the banner photo run into the page margin. */
    bleed?: string;
  }
> = {
  d0: {
    tone: "navy",
    hero: "/images/home/hero-application-engineering.jpg",
    photo: "/images/products/turning.jpg",
    photoWidth: "half",
    bleed: "xl:-mr-[calc(var(--gutter)*0.79)]",
  },
  d1: {
    tone: "sky",
    hero: "/images/machines/bg-70.jpg",
    photo: "/images/products/milling.jpg",
    bleed: "xl:-mr-[calc(var(--gutter)*0.63)]",
  },
  d2: {
    tone: "mint",
    hero: "/images/home/thumb-application-engineering.jpg",
    photo: "/images/products/boring.jpg",
    flip: true,
  },
  d3: {
    tone: "indigo",
    hero: "/images/home/thumb-vertical-turning.jpg",
    photo: "/images/products/turn-mill.jpg",
    photoWidth: "half",
  },
  d4: {
    tone: "slate",
    hero: "/images/products/hero-railway.jpg",
    photo: "/images/products/railway.jpg",
    photoWidth: "half",
    bleed: "xl:-mr-[calc(var(--gutter)*0.79)]",
  },
  d5: {
    tone: "sky",
    hero: "/images/machines/fp-series.jpg",
    photo: "/images/products/castings.jpg",
    photoWidth: "half",
  },
};

/** Models at the top of each division page. */
export const featuredModels: Record<string, string[]> = {
  d0: ["m0-0-0-0-0", "m0-1-0-0-0", "m0-2-0-0-0", "m0-3-0-0-0"],
  d1: ["m1-0-0-0-0", "m1-1-0-0-0", "m1-2-0-0-0", "m1-0-0-1-0"],
  d2: ["m2-0-0-0-0", "m2-1-0-0-0", "m2-2-0-0-0", "m2-0-0-1-0"],
  d3: ["m3-0-0-0-0", "m3-1-0-0-0", "m3-0-0-1-0", "m3-0-0-2-0"],
  d4: ["m4-0-0-0-0", "m4-1-0-0-0", "m4-2-0-0-0", "m4-3-0-0-0"],
  d5: ["m5-0-0-0-0", "m5-0-1-0-0", "m5-0-2-0-0"],
};

export const divisions = catalogue.divisions.map((division) => ({
  ...division,
  ...divisionLook[division.id],
  use: getCopy(division.id).use,
  count: modelsIn(division.id).length,
}));

const shortNames = ["Turning", "Milling", "Boring", "Turn mill", "Railway", "Cast iron"];
export const divisionTiles = divisions.map((division, i) => ({
  title: shortNames[i],
  href: division.href,
  image: division.hero,
}));

export const productTiles = [
  { title: "Machines", label: "01 / Production", href: routes.machines, image: "/images/home/hero-manufacturing.jpg" },
  {
    title: "Accessories",
    label: "02 / Integration",
    href: routes.accessories,
    image: "/images/products/accessories.jpg",
  },
];

export const waysToExplore = [
  { label: "Compare machine types", href: routes.machines, image: "/images/home/workpiece-plates.webp" },
  {
    label: "Start with a part",
    href: routes.findByWorkpiece,
    image: "/images/home/thumb-application-engineering.jpg",
    cover: true,
  },
  { label: "Find an accessory", href: routes.accessories, image: "/images/home/gear-turning.jpg", cover: true },
  { label: "Look up a model", href: routes.search, image: "/images/home/workpiece-rings.webp" },
];

export const portfolio = [
  {
    title: "Machines",
    text: "Six divisions, from turning and milling to railway equipment.",
    cta: "Explore Machines",
    href: routes.machines,
    image: "/images/products/milling.jpg",
  },
  {
    title: "Automation & Accessories",
    text: "Tool changing, measurement, workholding and machine upgrades.",
    cta: "Explore Technologies",
    href: routes.accessories,
    image: "/images/products/automatic-tool-changer.jpg",
  },
];

export const beyondMachines = [
  { title: "Industries", href: routes.industries, image: "/images/home/railways.jpg" },
  { title: "Solutions", href: routes.solutions, image: "/images/home/process-integration.jpg" },
  { title: "CARE", href: routes.care, image: "/images/home/gear-turning.jpg" },
];

export const machineFaqs = [
  {
    question: "Where can I see all the models?",
    answer: "Open a division, then choose a category and family. The Products menu also lists each model code.",
  },
  {
    question: "Can I request a custom machine?",
    answer: "Yes. Include the component dimensions and the operation in a custom enquiry.",
  },
  {
    question: "Which controls can I choose?",
    answer: "Control options depend on the model and operation. State the control you use in your enquiry.",
  },
  { question: "How do I request service?", answer: "Use CARE and identify your machine and serial number." },
];
