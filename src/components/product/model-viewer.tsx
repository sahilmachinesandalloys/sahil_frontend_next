"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ModelViewerProps {
  code: string;
  src: string;
  poster: string;
}

export const stageClass =
  "relative h-[min(55vh,91vw)] min-h-64 overflow-hidden bg-[radial-gradient(at_51%_39%,#fff_0,#f9faf9_55%,#edf0ee)]";
export const modelHint = "Drag to rotate · Scroll or pinch to zoom";

// The 3D library is large, so it downloads only when someone asks for the model.
const ModelCanvas = dynamic(() => import("./model-canvas").then((m) => m.ModelCanvas), {
  ssr: false,
  loading: () => <div className={stageClass} />,
});

export function ModelViewer({ code, src, poster }: ModelViewerProps) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="overflow-hidden rounded-card border border-[#d8dcdb] bg-white">
        {open ? (
          <ModelCanvas code={code} src={src} poster={poster} />
        ) : (
          <>
            <div className={stageClass}>
              <Image
                src={poster}
                alt={`${code} 3D model`}
                fill
                sizes="90vw"
                className="object-cover max-md:object-[85%_50%]"
              />
              <div className="absolute inset-0 grid place-items-center bg-navy-deep/25">
                <Button icon="cube" onClick={() => setOpen(true)}>
                  Open 3D model
                </Button>
              </div>
            </div>
            <p className="grid min-h-[66px] place-items-center px-4 text-center text-xs text-[#4a5557] md:text-sm">
              {modelHint}
            </p>
          </>
        )}
      </div>
      <p className="mt-2.5 text-[13px] text-[#555f60]">
        Illustrative preview. Machine specifications await Engineering approval.
      </p>
    </div>
  );
}
