import { HeroPicture } from "@/components/sections/hero-picture";
import type { ResourceHero as Hero } from "@/types/resource";
import { PaperCover } from "./paper-cover";
import { PhotoChecklist } from "@/components/sections/photo-checklist";

/** Banner picture of a resources page. */
export function ResourceHero({ hero }: { hero: Hero }) {
  switch (hero.kind) {
    case "visit":
      return <PhotoChecklist image={hero.image} items={hero.items} />;
    case "paper":
      return <PaperCover title={hero.title} image={hero.image} href={hero.href} />;
    default:
      return <HeroPicture hero={hero} />;
  }
}
