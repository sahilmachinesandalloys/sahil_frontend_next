"use client";

import { useEffect } from "react";
import { addRecent } from "@/hooks/use-recent";

/** Remembers that a product page was opened. Renders nothing. */
export function RecentTracker({ id }: { id: string }) {
  useEffect(() => addRecent(id), [id]);
  return null;
}
