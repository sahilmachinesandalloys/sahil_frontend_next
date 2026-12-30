"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import type { PhotoView } from "@/data/product-media";
import { cn } from "@/lib/cn";
import { PhotoButton } from "./photo-button";

interface HeroPhotoProps {
  code: string;
  photo: { src: string; title: string; note: string };
  alt: string;
  note: string;
  /** Close-ups of the same photo. */
  views?: PhotoView[];
  /** Links on the right of the caption. */
  children: ReactNode;
}

/** Product photo with its caption, a large view and optional close-ups. */
export function HeroPhoto({ code, photo, alt, note, views, children }: HeroPhotoProps) {
  const [index, setIndex] = useState(0);
  const view = views?.[index];

  return (
    <>
      <PhotoButton
        {...photo}
        ariaLabel={`Enlarge photo of ${code}`}
        className="group relative block h-[max(14rem,20vw)] w-full cursor-zoom-in overflow-hidden bg-white focus-visible:-outline-offset-2"
      >
        <span className="absolute inset-0 block [container-type:size]">
          <Image
            src={photo.src}
            alt={alt}
            fill
            preload
            sizes={view?.zoom ? "150vw" : "(min-width: 768px) 48vw, 95vw"}
            className="object-contain p-2 transition-transform duration-500"
            style={
              view?.zoom
                ? {
                    // The shift is measured on the short side of the frame, so it fits every screen.
                    transform: `translate(${view.zoom.x}cqmin, ${view.zoom.y}cqmin) scale(${view.zoom.scale})`,
                  }
                : undefined
            }
          />
        </span>
        <span className="absolute bottom-[15px] right-3.5 grid size-[2.4rem] place-items-center rounded-sm border border-line bg-white group-hover:border-brand group-hover:text-brand">
          <Icon name="zoom" />
        </span>
      </PhotoButton>
      {views && (
        <div role="group" aria-label="Photo view" className="flex justify-center gap-1.5 bg-white py-1.5">
          {views.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "min-h-9 rounded-sm px-3 text-[13px] font-bold transition-colors",
                i === index ? "bg-navy text-white" : "bg-[#f0f4f6] hover:bg-mist-deep",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="flex min-h-10 flex-wrap items-center gap-x-2 bg-[#f6f8f9] px-3 text-[13px] max-sm:justify-between max-sm:pb-[7px] max-sm:pt-1.5 sm:px-3.5">
        <span aria-live="polite" className="mr-auto text-body max-sm:w-full max-sm:text-xs max-sm:leading-6">
          {view?.note ?? note}
        </span>
        {children}
      </div>
    </>
  );
}
