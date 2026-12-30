"use client";

import type { ReactNode } from "react";
import { openTab } from "@/lib/tabs";

interface TabButtonProps {
  tab: string;
  /** Id of a field in the tab that should be ready for typing. */
  focus?: string;
  className?: string;
  children: ReactNode;
}

/** Button that opens a tab elsewhere on the page. */
export function TabButton({ tab, focus, className, children }: TabButtonProps) {
  return (
    <button type="button" onClick={() => openTab(tab, focus)} className={className}>
      {children}
    </button>
  );
}
