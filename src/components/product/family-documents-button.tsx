"use client";

import Image from "next/image";
import { useState } from "react";
import { DialogButton, type DialogButtonProps } from "@/components/ui/dialog-button";
import { SearchInput } from "@/components/ui/search-input";
import type { Brochure } from "@/data/product-media";
import { matches } from "@/lib/search";

interface FamilyDocumentsProps {
  family: string;
  documents: { code: string; brochure: Brochure }[];
}

function FamilyDocuments({ family, documents }: FamilyDocumentsProps) {
  const [query, setQuery] = useState("");
  const found = documents.filter(({ code }) => matches(`${code} ${family}`, query.trim()));

  return (
    <div className="p-5 md:p-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[0.69rem] font-bold uppercase tracking-[0.13em] text-brand-dark">Technical library</p>
          <h3 className="mt-1 text-2xl font-bold tracking-[-0.03em] md:text-[2rem] md:leading-tight">
            Catalogues & brochures
          </h3>
        </div>
        <p role="status" className="shrink-0 text-sm font-bold text-[#0b6b52]">
          {found.length} {found.length === 1 ? "model" : "models"}
        </p>
      </div>
      <div className="my-5 rounded-lg bg-mist-deep p-3">
        <SearchInput
          label="Enter model or family"
          placeholder="Enter model or family"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      {found.length === 0 ? (
        <p className="text-body">No document matches “{query}”.</p>
      ) : (
        <div className="grid items-center gap-5 border-b border-line pb-4 sm:grid-cols-[1fr_1.45fr]">
          <div className="flex items-center gap-4">
            <Image src={documents[0].brochure.cover} alt="" width={64} height={90} className="rounded-sm shadow-card" />
            <div>
              <strong className="block leading-tight">{family}</strong>
              <span className="text-sm text-body">Brochures by model or series</span>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-2">
            {found.map(({ code, brochure }) => (
              <li key={code}>
                <a
                  href={brochure.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${code}, ${brochure.label.toLowerCase()}, PDF`}
                  className="block rounded-lg border border-line px-3 py-2.5 font-bold hover:border-brand"
                >
                  {code}
                  <span className="mt-0.5 block text-sm text-brand-dark">
                    {brochure.label.split(" ")[0] === "Series" ? "Series" : "Brochure"} ↓
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Lists the brochures of every model in a family. */
export function FamilyDocumentsButton({
  family,
  documents,
  ...button
}: FamilyDocumentsProps & Pick<DialogButtonProps, "label" | "variant" | "className">) {
  return (
    <DialogButton title={family} tone="navy" size="md" {...button}>
      <FamilyDocuments family={family} documents={documents} />
    </DialogButton>
  );
}
