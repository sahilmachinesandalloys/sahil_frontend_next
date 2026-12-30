import Image from "next/image";
import { cn } from "@/lib/cn";
import type { PictureHero } from "@/types/hero";
import { CaptionPhoto } from "./caption-photo";
import { HeroTiles } from "./hero-tiles";
import { StepsPhoto } from "./steps-photo";

const shadow = "shadow-[6px_6px_0_rgb(182_74_25/0.12)]";

/** Lets the photo run past the page edge on large screens. */
const bleed = ({ flip, photo }: PictureHero) => {
  if (flip) return "xl:-ml-[calc(var(--gutter)*0.65)]";
  return photo === "wide" ? "xl:-mr-[calc(var(--gutter)*0.63)]" : "xl:-mr-[calc(var(--gutter)*0.79)]";
};

/** Banner picture made from data: photo links, or a photo with steps, with a caption or alone. */
export function HeroPicture({ hero }: { hero: PictureHero }) {
  if (hero.kind === "tiles") return <HeroTiles tiles={hero.tiles} layout={hero.layout ?? "lead"} plain={hero.plain} />;

  if (hero.kind === "steps")
    return (
      <StepsPhoto
        image={hero.image}
        label={hero.label}
        steps={hero.steps}
        tone={hero.panel}
        ruler={hero.ruler}
        className={cn(
          hero.shadow && shadow,
          hero.wide && bleed(hero),
          hero.low && "md:min-h-[clamp(200px,14.4vw,254px)]!",
        )}
      />
    );

  if (hero.kind === "photo")
    return (
      <div
        className={cn(
          "relative h-full min-h-40 overflow-hidden rounded-card md:min-h-[clamp(220px,18.5vw,326px)]",
          hero.shadow && shadow,
          hero.wide && bleed(hero),
        )}
      >
        <Image src={hero.image} alt="" fill preload sizes="(min-width: 768px) 50vw, 95vw" className="object-cover" />
      </div>
    );

  return (
    <CaptionPhoto
      image={hero.image}
      label={hero.label}
      caption={hero.caption}
      tone={hero.captionTone}
      underline={hero.underline}
      bar={hero.bar}
      ruler={hero.ruler}
      className={cn("md:min-h-[clamp(220px,18.5vw,326px)]", hero.wide && bleed(hero))}
    />
  );
}
