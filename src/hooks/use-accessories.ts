"use client";

import { useEffect, useState } from "react";
import type { Accessory } from "@/lib/search";

/** Downloads the accessory names when a search first needs them. */
export function useAccessories(enabled: boolean): Accessory[] {
  const [accessories, setAccessories] = useState<Accessory[]>([]);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    import("@/data/accessories.json").then((file) => active && setAccessories(file.default));
    return () => {
      active = false;
    };
  }, [enabled]);

  return accessories;
}
