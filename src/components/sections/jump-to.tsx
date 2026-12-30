"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import type { NavLink } from "@/types/navigation";

/** Choose a page from a list and open it. */
export function JumpTo({ label, links, start }: { label: string; links: NavLink[]; start?: string }) {
  const [href, setHref] = useState(start ?? links[0].href);

  return (
    <div className="wrap">
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-[9px] border-b border-[#d1dee4] py-3.5 md:grid-cols-[454fr_877fr_auto]">
        <strong className="leading-[1.55] max-md:col-span-2">{label}</strong>
        <Select
          aria-label={label}
          className="[&_select]:min-h-11"
          value={href}
          onChange={(event) => setHref(event.target.value)}
        >
          {links.map((link) => (
            <option key={link.href} value={link.href}>
              {link.label}
            </option>
          ))}
        </Select>
        <Button href={href} className="min-h-11 px-5!">
          Open →
        </Button>
      </div>
    </div>
  );
}
