import { fieldsOf, type Columns } from "@/data/capacity-fields";
import { getModel } from "@/lib/catalogue";

export interface HeroSlide {
  image: string;
  label: string;
  href: string;
}

interface CategoryContent {
  hero: string;
  /** The photo shows the machine on white, so all of it stays visible. */
  isolated?: true;
  /** Photos of the banner with the machine on them, instead of one photo. */
  slides?: HeroSlide[];
  /** Replaces the introduction in the banner. */
  intro?: string;
  finder?: { lead: string; note: string };
  /** Short names and texts of the families, by family id. */
  families?: Record<string, { name: string; text: string; image?: string; noun?: string }>;
  columns: Columns;
  /** Chosen by application instead of by size, so the page has no size filters. */
  byApplication?: true;
  guide?: { image: string; eyebrow: string; title: string; steps: { title: string; text: string }[] };
  relatedTitle?: string;
}

const slide = (id: string): HeroSlide => {
  const { image, code, href } = getModel(id);
  return { image, label: code, href };
};

/** Extra content of category pages, by category id. */
const content: Record<string, CategoryContent> = {
  "c0-0": {
    hero: "/images/machines/cnc-vtl-5000.jpg",
    slides: [slide("m0-0-0-6-0"), slide("m0-0-0-5-0"), slide("m0-0-1-1-0")],
    intro:
      "Compare four families by turning diameter, mounted height and total load. Include the fixture in the weight.",
    finder: {
      lead: "Enter your workpiece size",
      note: "Include the fixture in height and load. Enter any available figures.",
    },
    families: {
      "f0-0-0": {
        name: "CNC ram type",
        text: "For deep bores and facing cuts on rings and housings.",
        image: "/images/machines/cnc-vtl-3000.jpg",
      },
      "f0-0-1": {
        name: "Conventional",
        text: "Direct operator control for individual jobs and repairs.",
        image: "/images/machines/vtl-2000.jpg",
      },
      "f0-0-2": { name: "CNC turret", text: "Indexed tool changes for batches of hubs and flanges." },
      "f0-0-3": { name: "Large capacity", text: "For wide rings and heavy circular fabrications.", noun: "entries" },
    },
    columns: ["table", "turning", "height", "load"],
    guide: {
      image: "/images/menu/ring.jpg",
      eyebrow: "CNC Academy",
      title: "What to check before selection",
      steps: [
        {
          title: "Turning diameter",
          text: "Check the largest diameter to be machined. Table diameter alone does not establish clearance for the blank or jaws.",
        },
        {
          title: "Mounted height",
          text: "Include the fixture, then check tool reach, bore depth and approach clearance.",
        },
        {
          title: "Total load",
          text: "Add the workpiece and fixture weights. Ask Engineering to check the load distribution and centre of gravity.",
        },
      ],
    },
    relatedTitle: "Related categories",
  },
  "c0-1": {
    hero: "/images/menu/shaft.jpg",
    columns: ["centreHeight", "swing", "centres", "crossSlide"],
  },
  "c0-2": {
    hero: "/images/menu/turn.jpg",
    columns: ["x", "swing", "crossSlide", "bore"],
  },
  "c0-3": {
    hero: "/images/machines/cnc-rt-2000.jpg",
    isolated: true,
    columns: ["x", "turning", "length", "load"],
  },
  "c0-4": {
    hero: "/images/industries/oil-and-gas.jpg",
    columns: ["x", "swing", "centres", "load"],
  },
  "c1-0": {
    hero: "/images/home/plant.jpg",
    columns: ["columnGap", "x", "y", "z"],
  },
  "c1-1": {
    hero: "/images/machines/bg-70.jpg",
    columns: ["columnGap", "x", "y", "z"],
  },
  "c1-2": {
    hero: "/images/industries/precision-parts.jpg",
    columns: ["tableSize", "x", "tableLoad", "speed"],
  },
  "c2-0": {
    hero: "/images/menu/boring.jpg",
    columns: ["facing", "spindle", "x", "boring"],
  },
  "c2-1": {
    hero: "/images/machines/cnc-fb-110.jpg",
    isolated: true,
    columns: ["spindleStroke", "spindle", "x", "ram"],
  },
  "c2-2": {
    hero: "/images/machines/db-2000.jpg",
    isolated: true,
    columns: ["spindleGap", "spindle", "x", "tableLoad"],
  },
  "c3-0": {
    hero: "/images/menu/ring.jpg",
    columns: ["chuck", "turning", "height", "load"],
  },
  "c3-1": {
    hero: "/images/menu/gear.jpg",
    columns: ["turning", "swing", "centres", "crossSlide"],
  },
  "c4-0": {
    hero: "/images/industries/railways.jpg",
    columns: ["drive", "application", "tread", "cycle"],
    byApplication: true,
  },
  "c4-1": {
    hero: "/images/machines/atl-series.jpg",
    isolated: true,
    columns: ["drive", "application", "tread", "partLength"],
    byApplication: true,
  },
  "c4-2": {
    hero: "/images/menu/rail.jpg",
    columns: ["columnGap", "x", "y", "z"],
  },
  "c4-3": {
    hero: "/images/machines/bg-70.jpg",
    columns: ["tableSize", "x", "y", "columnGap"],
  },
  "c5-0": {
    hero: "/images/machines/fp-series.jpg",
    isolated: true,
    columns: ["standard", "product", "material", "flatness"],
    byApplication: true,
  },
};

/** Photo beside the selection guide, by division. */
const guidePhotos: Record<string, string> = {
  d0: "/images/menu/turn.jpg",
  d1: "/images/menu/ring.jpg",
  d2: "/images/menu/boring.jpg",
  d3: "/images/menu/shaft.jpg",
  d4: "/images/menu/rail.jpg",
  d5: "/images/machines/fp-series.jpg",
};

export function getCategoryContent(id: string) {
  const entry = content[id];
  if (!entry) throw new Error(`Add ${id} to category-content.ts`);
  const guidePhoto = entry.guide?.image ?? guidePhotos[`d${id[1]}`];
  return { ...entry, guidePhoto, fields: fieldsOf(entry.columns) };
}
