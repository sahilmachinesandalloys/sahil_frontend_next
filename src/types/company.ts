import type { ComponentProps } from "react";
import type { PhotoStory } from "@/components/sections/photo-story";
import type { TileStrip } from "@/components/sections/tile-strip";
import type { CalculatorTool, NotesTool } from "@/lib/solutions";
import type { PictureHero } from "./hero";
import type { NavLink } from "./navigation";

/** The block right under the banner. */
export type TopicTool =
  | CalculatorTool
  | NotesTool
  | ({ kind: "tiles" } & ComponentProps<typeof TileStrip>)
  | ({ kind: "story" } & ComponentProps<typeof PhotoStory>);

export interface CompanyTopic {
  name: string;
  href: string;
  summary: string;
  action: NavLink;
  /** Enquiry form for this page. The engineering form is used when empty. */
  enquiryHref?: string;
  hero: PictureHero;
  tool: TopicTool;
  ask: { title: string; question: string };
  focus: {
    title: string;
    image: string;
    imageAlt: string;
    /** Shows the whole picture, for machine cut-outs. */
    whole?: boolean;
    heading: string;
    text: string;
    cta: string;
  };
  /** Heading of the numbered steps, "What to discuss" when empty. */
  discussTitle?: string;
  discuss: { title: string; text: string }[];
  further: NavLink[];
}
