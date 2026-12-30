"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BrochureButton } from "@/components/product/brochure-button";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import type { DocumentFamily } from "@/lib/document-library";
import { findModels } from "@/lib/search";

const documentLink = "text-sm font-bold text-[#b03104] hover:underline";

/** Columns for the models of a family: one row for up to five, on wide screens. */
const columns = ["", "xl:grid-cols-1", "xl:grid-cols-2", "xl:grid-cols-3", "xl:grid-cols-4", "xl:grid-cols-5"];

function FamilyRow({ family, models }: { family: DocumentFamily; models: DocumentFamily["models"] }) {
  const { name, href, catalogue } = family;

  return (
    <li className="grid items-center gap-[17px] border-b border-[#d3dfe3] py-4 lg:grid-cols-[1fr_2.09fr]">
      <div className="flex items-center gap-3.5">
        <Image
          src={(catalogue ?? family.models[0].brochure).cover}
          alt=""
          width={65}
          height={91}
          className="h-auto w-[52px] shrink-0 rounded-sm border border-[#e2e7e9] shadow-[0_5px_15px_rgb(10_38_60/0.15)] md:w-[65px]"
        />
        <div>
          <Link href={href} className="block font-bold leading-[1.27] tracking-[-0.01em] hover:text-brand-dark">
            {name}
          </Link>
          {catalogue ? (
            <BrochureButton
              brochure={catalogue}
              label="Family catalogue ↓"
              className={cn(documentLink, "min-h-9 leading-[1.34]")}
            />
          ) : (
            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#485b68]">Brochures by model or series</p>
          )}
        </div>
      </div>
      <ul className={cn("grid grid-cols-2 gap-[7px] md:grid-cols-3", columns[Math.min(models.length, 5)])}>
        {models.map(({ id, code, href, brochure }) => (
          <li
            key={id}
            className="flex flex-col rounded-card border border-[#d4e0e5] px-[7px] py-[5px] transition-colors hover:border-brand md:px-[11px] md:py-1"
          >
            <Link
              href={href}
              className="py-2.5 text-[15px] font-bold leading-[1.25] hover:text-brand-dark md:pb-0 md:pt-[7px]"
            >
              {code}
            </Link>
            <BrochureButton
              brochure={brochure}
              label={brochure.label === "Series brochure" ? "Series ↓" : "Brochure ↓"}
              className={cn(documentLink, "mt-auto min-h-[42px] text-left leading-[1.25] md:min-h-[35px]")}
            />
          </li>
        ))}
      </ul>
    </li>
  );
}

/** All brochures of a range, by family. */
export function TechnicalLibrary({ families }: { families: DocumentFamily[] }) {
  const [chosen, setChosen] = useState("");
  const [query, setQuery] = useState("");
  const found = families
    .filter(({ id }) => !chosen || id === chosen)
    .map((family) => ({ family, models: findModels(family, query) }))
    .filter(({ models }) => models.length > 0);
  const count = found.reduce((total, { models }) => total + models.length, 0);

  return (
    <section aria-label="Technical library" className="mb-7">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase leading-[1.35] tracking-[0.115em] text-[#ae3c10]">
            Technical library
          </p>
          <h2 className="my-1.5 text-[clamp(23px,2.15vw,38px)] font-bold leading-[1.12] tracking-[-0.045em]">
            Catalogues & brochures
          </h2>
        </div>
        <p role="status" className="shrink-0 text-sm font-bold text-[#04665e]">
          {count} {count === 1 ? "model" : "models"}
        </p>
      </div>
      <div className={cn("my-3 grid gap-3 rounded-card bg-[#e9f0f3] p-3.5", families.length > 1 && "md:grid-cols-2")}>
        {families.length > 1 && (
          <Select
            aria-label="Select a family"
            className="[&_select]:min-h-11"
            value={chosen}
            onChange={(event) => setChosen(event.target.value)}
          >
            <option value="">All machine families</option>
            {families.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </Select>
        )}
        <input
          type="search"
          aria-label="Find a brochure"
          placeholder="Enter model or family"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-11 w-full rounded-[3px] border border-[#b5c4cc] bg-white px-3 text-base placeholder:text-body md:text-[15px]"
        />
      </div>
      {found.length === 0 ? (
        <p className="py-4">No match. Clear the search or select another family.</p>
      ) : (
        <ul>
          {found.map(({ family, models }) => (
            <FamilyRow key={family.id} family={family} models={models} />
          ))}
        </ul>
      )}
    </section>
  );
}
