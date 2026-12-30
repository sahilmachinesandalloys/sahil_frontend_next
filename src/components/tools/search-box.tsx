"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

interface SearchBoxProps {
  value: string;
  onChange: (text: string) => void;
  onSubmit: () => void;
  /** Adds a grey box around the field. */
  boxed?: boolean;
}

/** Field and button of the site search. */
export function SearchBox({ value, onChange, onSubmit, boxed }: SearchBoxProps) {
  return (
    <form
      role="search"
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        onSubmit();
      }}
      className={cn(
        "flex gap-2.5 rounded-card border border-[#cedde2] bg-[#f0f4f5]",
        boxed ? "p-3 max-md:flex-col md:p-[18px]" : "p-0",
      )}
    >
      <input
        type="search"
        name="q"
        aria-label="Search Sahil Machines"
        maxLength={100}
        autoComplete="off"
        placeholder="Try CNC VTL 1000, wheel lathe or spare parts"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-[51px] w-full min-w-0 flex-1 rounded-[3px] border border-[#c7cdce] bg-[#fcfcfb] px-3 text-base text-[#17262c] placeholder:text-body"
      />
      <Button type="submit" className="max-md:px-4! max-md:text-[13px]! md:px-7!">
        Search
      </Button>
    </form>
  );
}

/** The same box on any other page. It opens the search page with the typed text. */
export function SearchPageLink() {
  const router = useRouter();
  const [text, setText] = useState("");
  return (
    <SearchBox
      boxed
      value={text}
      onChange={setText}
      onSubmit={() => router.push(`${routes.search}?q=${encodeURIComponent(text.trim())}`)}
    />
  );
}
