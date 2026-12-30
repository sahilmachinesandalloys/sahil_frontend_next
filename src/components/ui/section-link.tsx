"use client";

import type { ComponentProps } from "react";

/** Link that scrolls smoothly to a section of the same page. */
export function SectionLink({
  section,
  ...props
}: Omit<ComponentProps<"a">, "href" | "onClick"> & { section: string }) {
  return (
    <a
      {...props}
      href={`#${section}`}
      onClick={(event) => {
        const target = document.getElementById(section);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }}
    />
  );
}
