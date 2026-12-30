"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import type { ShopFloorPhoto } from "@/data/home";
import { cn } from "@/lib/cn";

interface PhotoViewerProps {
  photos: ShopFloorPhoto[];
  start: number;
  onClose: () => void;
}

export function PhotoViewer({ photos, start, onClose }: PhotoViewerProps) {
  const [index, setIndex] = useState(start);
  const photo = photos[index];
  const move = (step: number) => setIndex((index + step + photos.length) % photos.length);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };
  const arrow =
    "grid size-11 shrink-0 place-items-center rounded-sm border border-line hover:border-brand hover:text-brand";

  return (
    <Dialog title="On the shop floor" size="xl" onClose={onClose} onKeyDown={onKeyDown}>
      <div className="grid md:grid-cols-[1.9fr_1fr]">
        <div className="relative aspect-[4/3] bg-charcoal md:aspect-auto md:min-h-[30rem]">
          <Image
            key={photo.id}
            src={photo.image}
            alt={`${photo.code} · Shop-floor photograph`}
            fill
            loading="eager"
            sizes="(min-width: 768px) 700px, 95vw"
            className="object-contain"
          />
        </div>
        <div aria-live="polite" className="self-center p-6 md:p-8">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.13em] text-brand-dark">{photo.type}</p>
          <h3 className="mt-3 text-title font-bold">{photo.code}</h3>
          <p className="mt-1 text-body">{photo.title}</p>
          <dl className="my-5 divide-y divide-line border-y border-line">
            {photo.specs.map((spec) => (
              <div key={spec.label} className="py-3">
                <dt className="text-xs text-body">{spec.label}</dt>
                <dd className="font-bold">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <Button href={photo.href} iconAfter="chevronRight">
            View model
          </Button>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-line p-4 md:col-span-2">
          <button type="button" aria-label="Previous photograph" onClick={() => move(-1)} className={arrow}>
            <Icon name="chevronLeft" />
          </button>
          <div className="flex gap-2 overflow-x-auto p-1">
            {photos.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.code}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  "shrink-0 overflow-hidden rounded-lg border-2",
                  i === index ? "border-brand" : "border-transparent",
                )}
              >
                <Image src={item.image} alt="" width={84} height={56} className="h-14 w-21 object-cover" />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next photograph" onClick={() => move(1)} className={arrow}>
            <Icon name="chevronRight" />
          </button>
        </div>
      </div>
    </Dialog>
  );
}
