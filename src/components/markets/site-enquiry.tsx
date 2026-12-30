"use client";

import { useId, useState } from "react";
import { TopicButton } from "@/components/enquiry/topic-button";
import { cn } from "@/lib/cn";

interface SiteEnquiryProps {
  country: string;
  /** What the enquiry is about, e.g. the machine family. */
  subject?: string;
  /** Colour of the small label. */
  tone?: "green" | "rust";
}

/** City field with an enquiry button. The city goes along to the form. */
export function SiteEnquiry({ country, subject, tone = "green" }: SiteEnquiryProps) {
  const [city, setCity] = useState("");
  const id = useId();
  const site = `Installation site — ${city.trim() ? `${city.trim()}, ` : ""}${country}`;

  return (
    <>
      <div className="-mt-3.5 w-full">
        <label
          htmlFor={id}
          className={cn(
            "block text-[11px] font-bold uppercase leading-[1.45] tracking-[0.12em]",
            tone === "green" ? "text-[#006763]" : "text-[#b73b0f]",
          )}
        >
          Installation city in {country}
        </label>
        <input
          id={id}
          type="text"
          maxLength={90}
          autoComplete="off"
          placeholder="City or site (optional)"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className="mt-1.5 h-[46px] w-full rounded-[3px] border border-[#b5c4cc] bg-white px-3.5 text-base text-ink placeholder:text-body md:max-w-[390px]"
        />
      </div>
      <TopicButton
        topic={[subject, site].filter(Boolean).join("\n")}
        className="max-md:mt-3.5 max-md:px-3.5! max-md:text-[13px]! md:mt-1"
      >
        International enquiry
      </TopicButton>
    </>
  );
}
