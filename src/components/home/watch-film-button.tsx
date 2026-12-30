"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { TextLink } from "@/components/ui/text-link";

/** Opens the machining film. The video file downloads only when it is played. */
export function WatchFilmButton({ modelHref, className }: { modelHref: string; className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="ghost" icon="play" className={className} onClick={() => setOpen(true)}>
        Watch machining
      </Button>
      {open && (
        <Dialog title="Machine video" size="xl" onClose={() => setOpen(false)}>
          <div className="grid gap-6 p-5 md:grid-cols-2 md:items-center">
            <video
              controls
              playsInline
              preload="none"
              poster="/images/home/thumb-vertical-turning.jpg"
              src="/videos/u-drilling.mp4"
              className="max-h-[65dvh] w-full bg-black"
            />
            <div>
              <h3 className="text-heading font-bold">Machining demonstration</h3>
              <p className="my-3 text-body">
                From the Sahil Machines film collection. This clip illustrates drilling. Confirm the tooling required
                for your machine with Engineering.
              </p>
              <TextLink href={modelHref}>Explore CNC VTM 3000</TextLink>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
