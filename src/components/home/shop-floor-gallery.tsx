"use client";

import Image from "next/image";
import { useState } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { textLinkClass } from "@/components/ui/text-link";
import type { ShopFloorPhoto } from "@/data/home";
import { cn } from "@/lib/cn";
import { PhotoViewer } from "./photo-viewer";

export function ShopFloorGallery({ photos }: { photos: ShopFloorPhoto[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="wrap pt-9 md:pt-[68px]">
      <SectionHeading
        eyebrow="SURAJ / Machine gallery"
        title="On the shop floor"
        size="large"
        eyebrowClassName="mb-2.5!"
      >
        <button type="button" onClick={() => setActive(0)} className={textLinkClass}>
          View all {photos.length} photos <Icon name="chevronRight" className="size-4" />
        </button>
      </SectionHeading>
      <RevealGroup className="mt-3 grid grid-cols-2 md:mt-[26px] gap-2.5 md:grid-cols-3 md:gap-5">
        {photos.slice(0, 3).map((photo, i) => (
          <RevealItem key={photo.id} from="unfold" className={cn(i === 0 && "max-md:col-span-2")}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group block w-full overflow-hidden rounded-card border border-line bg-white text-left transition duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-[#243236]">
                <Image
                  src={photo.image}
                  alt={`${photo.code} on the shop floor`}
                  fill
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex items-center justify-between px-2.5 py-2.5 text-[13.6px] font-bold leading-[1.34] text-charcoal md:px-5 md:py-[17px] md:text-[18px] md:leading-[1.34]">
                {photo.code}
                <Icon name="zoom" className="text-brand-dark" />
              </span>
            </button>
          </RevealItem>
        ))}
      </RevealGroup>
      {active !== null && <PhotoViewer photos={photos} start={active} onClose={() => setActive(null)} />}
    </div>
  );
}
