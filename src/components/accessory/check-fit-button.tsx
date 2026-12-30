"use client";

import { Button } from "@/components/ui/button";

/** Id of the field in the "Will it fit" bar. */
export const HOST_FIELD = "host-machine";

/** Moves to the "Will it fit your machine?" bar. */
export function CheckFitButton() {
  return (
    <Button
      onClick={() => {
        const field = document.getElementById(HOST_FIELD);
        field?.focus({ preventScroll: true });
        field?.scrollIntoView({ behavior: "smooth", block: "center" });
      }}
    >
      Check fit
    </Button>
  );
}
