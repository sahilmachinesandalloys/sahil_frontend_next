"use client";

import { useState } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";
import type { MachineCardData } from "@/types/catalogue";
import { ModelTile } from "./model-tile";
import { SegmentedToggle } from "./segmented-toggle";
import type { View } from "./view-toggle";

interface ModelTilesProps {
  models: MachineCardData[];
  view: View;
  family?: string;
  /** Lower rows in the list, for a long family. */
  compact?: boolean;
}

export function ModelTiles({ models, view, family, compact }: ModelTilesProps) {
  return (
    // The key restarts the animation when the view or the list changes.
    <RevealGroup
      key={`${view}-${models.length}`}
      className={cn("grid", view === "grid" ? "grid-cols-2 gap-2.5 md:gap-3.5 lg:grid-cols-4" : "gap-1")}
    >
      {models.map((model) => (
        <RevealItem key={model.id} from={view === "grid" ? "tilt" : "up"}>
          <ModelTile model={model} view={view} family={family} compact={compact} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

/** Models of one family with their own Cards and List switch. */
export function ModelGroup({
  models,
  startView,
  family,
}: {
  models: MachineCardData[];
  startView: View;
  family: string;
}) {
  const [view, setView] = useState(startView);
  return (
    <>
      <div className="mb-2.5 flex items-center justify-between text-[13px] text-[#566267] md:text-sm">
        {models.length} {models.length === 1 ? "item" : "items"}
        <SegmentedToggle view={view} onChange={setView} />
      </div>
      <ModelTiles models={models} view={view} family={family} />
    </>
  );
}
