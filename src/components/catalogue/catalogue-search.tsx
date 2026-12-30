"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { BrochureButton } from "@/components/product/brochure-button";
import { FamilyDocumentsButton } from "@/components/product/family-documents-button";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/search-input";
import type { DocumentFamily, DocumentGroup } from "@/lib/document-library";
import { findNames } from "@/lib/match";

const action =
  "flex min-h-11 shrink-0 items-center gap-2.5 text-sm font-bold text-brand-dark hover:underline md:text-[15.4px]";

const pdf = (
  <>
    <Icon name="download" className="size-[21px]" /> PDF
  </>
);

interface ResultProps {
  name: string;
  note: string;
  href: string;
  image: string;
  /** Opens the document. */
  children: ReactNode;
}

function Result({ name, note, href, image, children }: ResultProps) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-[#d7dbdb] py-3 md:px-3">
      <Link href={href} className="group flex min-w-0 items-center gap-3 md:gap-4">
        <Image src={image} alt="" width={74} height={58} className="h-[58px] w-[74px] shrink-0 object-contain" />
        <span>
          <strong className="block leading-[1.35] tracking-[-0.016em] group-hover:text-brand-dark">{name}</strong>
          <span className="mt-1 block text-sm leading-[1.35] text-[#555958]">{note}</span>
        </span>
      </Link>
      {children}
    </li>
  );
}

interface CatalogueSearchProps {
  groups: DocumentGroup[];
  families: DocumentFamily[];
  /** Cards that are always shown below. */
  children: ReactNode;
}

/** Finds the PDF of a division, category, family or model. */
export function CatalogueSearch({ groups, families, children }: CatalogueSearchProps) {
  const [query, setQuery] = useState("");
  const typed = query.trim();
  const foundGroups = typed ? findNames(groups, ({ name }) => name, typed) : [];
  const foundFamilies = typed ? findNames(families, ({ name }) => name, typed) : [];
  const foundModels = typed
    ? findNames(
        families.flatMap((family) => family.models.map((model) => ({ ...model, family }))),
        ({ search }) => search,
        typed,
      )
    : [];
  const count = foundGroups.length + foundFamilies.length + foundModels.length;

  return (
    <>
      <SearchInput
        label="Find a catalogue"
        placeholder="Try CNC VTL 2000 or Boring Machines"
        className="h-[59px]"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p role="status" className="py-3 text-[14.4px] leading-[1.4] text-[#485158]">
        {typed ? `${count} matching ${count === 1 ? "document" : "documents"}` : "6 catalogue ranges"}
      </p>
      {typed && count === 0 && (
        <p className="mb-5 rounded-card bg-mist p-5">
          No matching product. Check the code, clear the search or ask Engineering.
        </p>
      )}
      {count > 0 && (
        <ul className="mb-7">
          {foundGroups.map(({ id, preview, ...group }) => (
            <Result key={id} {...group}>
              <a href={preview} download aria-label={`${group.name}, PDF`} className={action}>
                {pdf}
              </a>
            </Result>
          ))}
          {foundFamilies.map(({ id, name, category, href, image, catalogue, models }) => (
            <Result key={id} name={name} note={category} href={href} image={image}>
              {catalogue ? (
                <BrochureButton brochure={catalogue} label={pdf} className={action} />
              ) : (
                <FamilyDocumentsButton family={name} documents={models} label={pdf} className={action} />
              )}
            </Result>
          ))}
          {foundModels.map(({ id, code, href, image, brochure, family }) => (
            <Result key={id} name={code} note={`${family.name} · ${family.division}`} href={href} image={image}>
              <BrochureButton brochure={brochure} label={`${brochure.label} ↓`} className={action} />
            </Result>
          ))}
        </ul>
      )}
      {children}
    </>
  );
}
