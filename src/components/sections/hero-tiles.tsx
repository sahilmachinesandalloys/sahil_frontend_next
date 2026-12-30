import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

interface Tile {
  title: string;
  href: string;
  image: string;
  label?: string;
}

const TileArrow = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "grid size-6 shrink-0 place-items-center rounded-full border border-white/50 transition-colors group-hover:bg-white group-hover:text-ink md:size-8",
      className,
    )}
  >
    <Icon name="arrowRight" className="size-3.5 md:size-[18px]" />
  </span>
);

type Layout = "auto" | "lead" | "towers" | "film";

interface HeroTilesProps {
  tiles: Tile[];
  /**
   * auto: two tall tiles, three in a row, or a grid of six.
   * lead: the first of three large, with the others stacked beside it.
   * towers: three tall tiles side by side.
   * film: one wide tile.
   */
  layout?: Layout;
  /** Lower tiles in the lead layout. */
  low?: boolean;
  /** Leaves out the orange line at the bottom. */
  plain?: boolean;
}

/** Linked photo tiles for a PageHero. */
export function HeroTiles({ tiles, layout = "auto", low, plain }: HeroTilesProps) {
  const lead = layout === "lead";
  const towers = layout === "towers";
  const film = layout === "film";
  const auto = layout === "auto";
  const tall = auto && tiles.length <= 2;
  const row = auto && tiles.length === 3;
  const line = !plain && (tall || lead || towers);

  return (
    <div
      className={cn(
        "grid gap-1 md:gap-[5px]",
        film ? "grid-cols-1" : "grid-cols-2",
        line && "border-b-4 border-[#ed5923]",
        tall && "md:grid-cols-[1.25fr_1fr]",
        lead && "md:grid-cols-[1.14fr_1fr]",
        towers && "md:grid-cols-3",
        auto && !tall && "sm:grid-cols-3",
      )}
    >
      {tiles.map((tile, i) => (
        <Link
          key={tile.href}
          href={tile.href}
          className={cn(
            "group relative block overflow-hidden rounded-card bg-charcoal text-white",
            tall && "h-[156px] md:h-[clamp(17rem,28vw,30.9rem)]",
            row && "h-[140px] max-sm:first:col-span-2 md:h-[clamp(170px,13.6vw,240px)]",
            lead && (low ? "md:h-[clamp(95px,7.7vw,136px)]" : "md:h-[clamp(110px,8.98vw,158.5px)]"),
            lead && "h-[105px] first:col-span-2 md:first:col-span-1 md:first:row-span-2 md:first:h-auto",
            towers && "h-[105px] max-md:first:col-span-2 md:h-[clamp(216px,18.25vw,322px)]",
            film && "h-[192px] md:h-[clamp(220px,18.5vw,326px)]",
            auto && !tall && !row && "h-[105px] md:h-[clamp(7rem,9.13vw,11rem)]",
          )}
        >
          <Image
            src={tile.image}
            alt=""
            fill
            loading="eager"
            sizes={
              film
                ? "(min-width: 768px) 46vw, 92vw"
                : tall
                  ? "(min-width: 768px) 30vw, 45vw"
                  : "(min-width: 640px) 19vw, 45vw"
            }
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-b from-transparent from-25% to-[#071827]/90"
          />
          <span className="absolute inset-x-[11px] bottom-[11px] flex items-end justify-between gap-2 md:inset-x-[1.75vw] md:bottom-[1.75vw]">
            <span className={cn((row || towers) && "max-md:pr-7", towers && "md:pr-3")}>
              {tile.label && (
                <span
                  className={cn(
                    "mb-[5px] block text-[9px] font-bold uppercase leading-[1.45] tracking-[0.12em] md:text-[10.5px]",
                    film && "text-[#ffb38a]",
                  )}
                >
                  {tile.label}
                </span>
              )}
              <strong
                className={cn(
                  "text-base leading-[1.28] tracking-[-0.025em]",
                  row || lead || towers
                    ? "md:text-[max(14px,1.39vw)]"
                    : i === 0
                      ? "md:text-[max(16px,1.9vw)]"
                      : "md:text-[max(14px,1.47vw)]",
                )}
              >
                {tile.title}
              </strong>
            </span>
            {!row && !towers && <TileArrow />}
          </span>
          {(row || towers) && (
            <TileArrow className="absolute max-md:bottom-[11px] max-md:right-[11px] md:right-[18px] md:top-[18px] md:border-transparent md:bg-[#d74410]" />
          )}
        </Link>
      ))}
    </div>
  );
}
