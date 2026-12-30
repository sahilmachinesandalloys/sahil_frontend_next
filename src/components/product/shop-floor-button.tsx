"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import type { ShopFloorPhoto } from "@/data/home";

const PhotoViewer = dynamic(() => import("@/components/home/photo-viewer").then((m) => m.PhotoViewer));

/** Opens the photos of machines on the shop floor. */
export function ShopFloorButton({ photos, start }: { photos: ShopFloorPhoto[]; start: number }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="group flex min-h-[57px] w-full items-center gap-3 bg-white px-[15px] text-left text-sm font-bold leading-[1.35] hover:text-brand-dark focus-visible:-outline-offset-2"
      >
        <Icon name="zoom" className="size-[18px] text-[#a52e13]" />
        <span>
          Shop-floor photos
          <small className="block text-[12.8px] font-normal text-body">{photos.length} machines</small>
        </span>
        <Icon
          name="chevronRight"
          className="ml-auto size-[17px] text-[#a52e13] transition-transform group-hover:translate-x-1"
        />
      </button>
      {open && <PhotoViewer photos={photos} start={start} onClose={() => setOpen(false)} />}
    </>
  );
}
