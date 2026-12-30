"use client";

import { useEffect, useState } from "react";
import type { Catalogue } from "@/types/catalogue";

let cache: Catalogue | null = null;

/** Downloads the catalogue only when a menu or search box first needs it. */
export function useCatalogue(enabled = true): Catalogue | null {
  const [catalogue, setCatalogue] = useState(cache);

  useEffect(() => {
    if (!enabled || catalogue) return;
    let active = true;
    import("@/data/catalogue.json").then((file) => {
      cache = file.default;
      if (active) setCatalogue(cache);
    });
    return () => {
      active = false;
    };
  }, [enabled, catalogue]);

  return catalogue;
}
