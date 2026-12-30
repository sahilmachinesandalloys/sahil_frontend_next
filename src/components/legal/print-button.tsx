"use client";

import { Button } from "@/components/ui/button";

/** Prints the article of the page. */
export function PrintButton({ children }: { children: string }) {
  return (
    <Button variant="outline" onClick={() => window.print()} className="border-[#8e9da7]!">
      {children}
    </Button>
  );
}
