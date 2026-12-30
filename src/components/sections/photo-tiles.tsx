import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

interface PhotoTilesProps {
  /** `cover` fills the tile with the photo; machine cut-outs are shown whole. */
  items: { label: string; href: string; image: string; cover?: boolean }[];
  /** Lower tiles, for a row beside a heading. */
  compact?: boolean;
  /** Three tiles are low by default, `slim` does the same for four. `tall` makes them as high as four, `film` leads with a wide film tile. */
  size?: "low" | "tall" | "film" | "slim";
  /** Leaves out the numbers. */
  plain?: boolean;
}

/** Three or four numbered photo links. */
export function PhotoTiles({ items, compact, size = "low", plain }: PhotoTilesProps) {
  const three = items.length === 3;
  const film = size === "film";
  const low = size === "slim" || (three && size === "low");

  return (
    <RevealGroup
      className={cn(
        "grid grid-cols-2 gap-[7px]",
        film ? "md:grid-cols-[1.45fr_1fr_1fr]" : three ? "md:grid-cols-3" : "lg:grid-cols-4",
        compact ? "md:gap-2.5" : "md:gap-3.5",
      )}
    >
      {items.map((item, i) => (
        <RevealItem key={item.label} from="tilt" className={three ? "max-md:last:col-span-2" : undefined}>
          <Link
            href={item.href}
            className={cn(
              "group relative block h-[113px] overflow-hidden rounded-card bg-[#e8eff1] text-white",
              low && (plain ? "md:h-[clamp(100px,7.1vw,125px)]" : "md:h-[clamp(100px,6.24vw,110px)]"),
              film && "md:h-[clamp(140px,10.77vw,190px)]",
              !low && !film && (compact ? "md:h-[clamp(130px,8.85vw,156px)]" : "md:h-[clamp(150px,10.77vw,190px)]"),
            )}
          >
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 23vw, 46vw"
              className={cn(
                "transition-transform duration-300 group-hover:scale-105",
                item.cover ? "object-cover" : "object-contain pb-[33px] pt-[7px]",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-0",
                low && !plain
                  ? "bg-[linear-gradient(75deg,#061e34fc_7%,#061e34df_49%,#08243833)]"
                  : "bg-[linear-gradient(#0b213204_8%,#031d3455_40%,#001a30f9_100%)]",
              )}
            />
            <span className="absolute inset-x-[11px] bottom-[11px] block md:inset-x-3.5 md:bottom-3.5">
              {!plain && (
                <span className="block text-[10px] font-bold leading-[1.35] tracking-widest text-[#ffad7b] md:text-xs md:leading-[1.35]">{`0${i + 1}`}</span>
              )}
              <span className="mt-1 flex items-end justify-between gap-1 text-[15px] font-bold leading-[1.24] tracking-[-0.024em] md:text-[clamp(1.05rem,1.25vw,22px)]">
                {item.label}
                {film && i === 0 ? (
                  <span className="hidden size-[38px] shrink-0 place-items-center rounded-full border border-white md:grid">
                    <Icon name="play" />
                  </span>
                ) : (
                  <Icon
                    name="arrowRight"
                    className="hidden shrink-0 transition-transform group-hover:translate-x-1 md:block"
                  />
                )}
              </span>
            </span>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
