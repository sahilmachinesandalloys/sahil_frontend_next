import type { ComponentProps } from "react";
import type { TileStrip } from "@/components/sections/tile-strip";
import type { Resource } from "@/data/resources";
import type { HeroBase, PictureHero } from "./hero";
import type { NavLink } from "./navigation";

/** Photo with a checklist for a visit. */
interface VisitHero extends HeroBase {
  kind: "visit";
  image: string;
  items: string[];
}

/** Front page of a technical paper. */
interface PaperHero extends HeroBase {
  kind: "paper";
  title: string;
  image: string;
  href: string;
}

export type ResourceHero = PictureHero | VisitHero | PaperHero;

export interface ResourcePageData {
  name: string;
  href: string;
  eyebrow: string;
  summary: string;
  /** Pages above this one in the breadcrumbs. */
  parents?: NavLink[];
  hero: ResourceHero;
  /** Opens `href`, or scrolls down to the list when it is left out. */
  action?: { label: string; href?: string };
  /** Photo links under the banner. */
  strip?: ComponentProps<typeof TileStrip>;
  /** A small question to test the reader, in place of the photo links. */
  quiz?: boolean;
  /** One question that goes along to the enquiry form. */
  ask?: { title: string; question: string };
  /** Links to the parts of this area. */
  areas?: NavLink[];
  library: {
    title?: string;
    link?: NavLink;
    items: Resource[];
    /** Name of the filter when nothing is chosen. The choices come from the groups. */
    all?: string;
    groups?: string[];
  };
  /** Line under the list. */
  note?: string;
  /** Drop-down with all items and these extra pages. `first` shows it above the list, `start` is the item chosen at first. */
  jump?: { label: string; links: NavLink[]; first?: boolean; start?: string };
  band: "machine" | "component" | "training";
  /** Shows the band to subscribe to this area. */
  follow?: boolean;
}
