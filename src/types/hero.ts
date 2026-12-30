import type { ComponentProps } from "react";
import type { HeroTiles } from "@/components/sections/hero-tiles";
import type { HeroTone } from "@/components/sections/page-hero";

export interface HeroBase {
  tone: HeroTone;
  /** Shows the picture on the left. */
  flip?: boolean;
  /** Share of the width given to the picture. */
  photo?: "half" | "wide";
}

/** Photo with a caption box. `wide` lets it run past the page edge on large screens. */
interface CaptionHero extends HeroBase {
  kind: "caption";
  image: string;
  label: string;
  caption: string;
  wide?: boolean;
  captionTone?: "orange" | "amber";
  underline?: boolean;
  bar?: boolean;
  ruler?: boolean;
}

/** Photo with three numbered steps. */
interface StepsHero extends HeroBase {
  kind: "steps";
  image: string;
  label: string;
  steps: string[];
  panel?: "orange" | "amber" | "blue";
  ruler?: boolean;
  /** Lets the photo run past the page edge on large screens. */
  wide?: boolean;
  shadow?: boolean;
  /** Lower photo. */
  low?: boolean;
}

/** Only a photo. */
interface PhotoHero extends HeroBase {
  kind: "photo";
  image: string;
  wide?: boolean;
  shadow?: boolean;
}

/** Photo links. */
interface TilesHero extends HeroBase {
  kind: "tiles";
  tiles: ComponentProps<typeof HeroTiles>["tiles"];
  layout?: ComponentProps<typeof HeroTiles>["layout"];
  plain?: boolean;
}

export type PictureHero = CaptionHero | StepsHero | PhotoHero | TilesHero;
