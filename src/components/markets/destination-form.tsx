"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import type { NavLink } from "@/types/navigation";

/** Choose a country and open its page for the current machine family. */
export function DestinationForm({ countries, start = "" }: { countries: NavLink[]; start?: string }) {
  const router = useRouter();
  const [href, setHref] = useState(start);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push(href);
      }}
      className="mt-8 grid max-w-[850px] items-end gap-4 rounded-card border border-l-[3px] border-[#d8dad9] border-l-[#bd3f17] bg-white p-4 shadow-[0_4px_15px_rgb(28_32_34/0.02)] md:grid-cols-[1fr_auto] md:p-6"
    >
      <label className="block text-sm font-bold leading-[1.55]">
        Project destination
        <Select
          required
          value={href}
          onChange={(event) => setHref(event.target.value)}
          className="mt-3.5 font-normal [&_select]:min-h-[51px] [&_select]:border-[#98a1a4] [&_select]:text-base"
        >
          <option value="" disabled>
            Select country
          </option>
          {countries.map((country) => (
            <option key={country.href} value={country.href}>
              {country.label}
            </option>
          ))}
        </Select>
      </label>
      <button
        type="submit"
        className="flex min-h-[43px] items-center justify-between gap-4 rounded-sm bg-ink px-3.5 text-[14.4px] font-bold tracking-[-0.012em] text-white transition-colors hover:bg-[#1c3a50] md:px-[21px] md:text-[15px]"
      >
        Explore destination <Icon name="chevronRight" className="size-[18px]" />
      </button>
    </form>
  );
}
