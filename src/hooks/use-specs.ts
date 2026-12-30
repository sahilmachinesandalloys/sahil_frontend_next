"use client";

import { useEffect, useState } from "react";
import type { MachineModel, MachineCardData } from "@/types/catalogue";

type SpecFile = Record<string, string[][]>;
let cache: SpecFile | null = null;

/** Downloads the specifications when a comparison first needs them. */
export function useSpecs(enabled = true) {
  const [specs, setSpecs] = useState(cache);

  useEffect(() => {
    if (!enabled || specs) return;
    let active = true;
    import("@/data/specs.json").then((file) => {
      cache = file.default as SpecFile;
      if (active) setSpecs(cache);
    });
    return () => {
      active = false;
    };
  }, [enabled, specs]);

  const withSpecs = (model: MachineModel): MachineCardData => ({
    ...model,
    specs: (specs?.[model.id] ?? []).map(([label, value]) => ({ label, value })),
  });
  return { ready: specs !== null, withSpecs };
}
