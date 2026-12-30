"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import type { NavLink } from "@/types/navigation";

/** List of the other policies with a button that opens the chosen one. */
export function PolicySelect({ policies }: { policies: NavLink[] }) {
  const [href, setHref] = useState(policies[0].href);

  return (
    <div className="wrap">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-[9px] border-b border-[#d1dee4] py-3.5">
        <strong className="max-md:basis-full md:w-[31.5%]">Other policies</strong>
        <Select
          aria-label="Other policies"
          value={href}
          onChange={(event) => setHref(event.target.value)}
          className="flex-1 [&_select]:min-h-11"
        >
          {policies.map((policy) => (
            <option key={policy.href} value={policy.href}>
              {policy.label}
            </option>
          ))}
        </Select>
        <Button href={href} iconAfter="arrowRight" className="min-h-11 px-4!">
          Open
        </Button>
      </div>
    </div>
  );
}
