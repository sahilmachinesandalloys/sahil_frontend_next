import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { Resource } from "@/data/resources";
import { cn } from "@/lib/cn";

interface ResourceCardProps {
  item: Resource;
  /** Card, row, or a row with a larger photo. */
  layout: "grid" | "list" | "wide";
  /** The card fills the whole width. */
  large?: boolean;
}

/** One film, article, catalogue or guide. */
export function ResourceCard({ item, layout, large }: ResourceCardProps) {
  const grid = layout === "grid";

  return (
    <Link
      href={item.href}
      className={cn(
        "group relative",
        grid
          ? "block h-full overflow-hidden rounded-card border border-[#d7dbdb] bg-white pb-[22px] transition duration-300 hover:border-brand hover:shadow-card"
          : "grid gap-3.5 py-[17px] md:items-center md:gap-[26px] md:py-6",
        layout === "list" && "md:grid-cols-[24%_1fr_35px]",
        layout === "wide" && "md:grid-cols-[35%_1fr_35px]",
      )}
    >
      <span
        className={cn(
          "relative block overflow-hidden",
          item.whole ? "bg-white" : "bg-[#eff2f5]",
          grid ? "aspect-[1.92] border-b border-[#d7dbdb]" : "rounded-card max-md:aspect-[1.92] md:aspect-[1.777]",
        )}
      >
        <Image
          src={item.image}
          alt=""
          fill
          sizes={large ? "92vw" : "(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"}
          className={cn(
            "transition-transform duration-500 group-hover:scale-105",
            item.whole ? "object-contain p-2.5" : "object-cover",
          )}
        />
        {item.film && (
          <span className="absolute left-1/2 top-1/2 grid size-[46px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#be3c15] text-white shadow-[0_0_0_5px_rgb(255_255_255/0.4)]">
            <Icon name="play" className="size-[22px] fill-current" />
          </span>
        )}
      </span>
      <span className={cn("block", grid && "px-4 pt-[18px] md:px-[22px] md:pt-5")}>
        <span className="block text-[11.36px] font-bold uppercase leading-[1.45] tracking-[0.105em] text-[#be3c15]">
          {item.tag}
        </span>
        <h3
          className={cn(
            "my-2 text-balance font-bold leading-[1.21] tracking-[-0.033em] text-charcoal group-hover:text-brand-dark",
            grid
              ? "text-[19.7px] md:text-[clamp(19px,1.41vw,24.8px)]"
              : "text-[17.9px] md:text-[clamp(18px,1.56vw,27.5px)]",
          )}
        >
          {item.title}
        </h3>
        <span
          className={cn(
            "block max-w-[669px] text-pretty text-[15.6px] leading-[1.62] text-[#485158]",
            !grid && "max-md:text-[14.56px]",
          )}
        >
          {item.text}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-[35px] place-items-center rounded-[3px] transition-colors group-hover:bg-[#be3c15] group-hover:text-white",
          grid ? "absolute right-3 top-3 bg-white shadow-[0_0_0_1px_rgb(34_34_34/0.07)]" : "bg-sand max-md:hidden",
        )}
      >
        <Icon name="chevronRight" className="size-[22px]" />
      </span>
    </Link>
  );
}
