import { SectionHeading } from "@/components/ui/section-heading";
import { PhotoTiles } from "./photo-tiles";

interface TileStripProps {
  eyebrow: string;
  title: string;
  items: Parameters<typeof PhotoTiles>[0]["items"];
  size?: Parameters<typeof PhotoTiles>[0]["size"];
}

/** Slim section with a heading on the left and numbered photo links beside it. */
export function TileStrip({ eyebrow, title, items, size }: TileStripProps) {
  return (
    <section className="border-b border-[#ccdae1] py-4 md:py-[1.8vw]">
      <div className="wrap items-center gap-[42px] lg:flex">
        <SectionHeading
          size="compact"
          eyebrow={eyebrow}
          title={title}
          className="mb-[13px] shrink-0 md:mb-4 lg:mb-0 lg:w-[min(20.25vw,357px)]"
          eyebrowClassName="mb-1.5! pt-2 leading-[1.35]! max-md:text-[10px]"
        />
        <div className="flex-1">
          <PhotoTiles compact items={items} size={size} />
        </div>
      </div>
    </section>
  );
}
