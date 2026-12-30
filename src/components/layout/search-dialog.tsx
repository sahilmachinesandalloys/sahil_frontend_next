"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { SizeResults } from "@/components/product/size-results";
import { ModelResults } from "@/components/product/model-results";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/search-input";
import { navSections } from "@/data/navigation";
import { useCatalogue } from "@/hooks/use-catalogue";
import { routes } from "@/lib/routes";
import { searchModels } from "@/lib/search";
import { sizeOptions } from "@/lib/size-search";

const pages = navSections.flatMap((section) => section.groups.flatMap((group) => group.links));
const row =
  "flex items-center justify-between gap-4 px-3 py-3.5 font-bold hover:bg-mist focus-visible:-outline-offset-2";

/** Site search: machine models plus every page in the main menu. */
export function SearchDialog({ onClose }: { onClose: () => void }) {
  const catalogue = useCatalogue();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();

  const models = useMemo(() => (catalogue ? searchModels(catalogue, query, 8) : []), [catalogue, query]);
  const sizes = sizeOptions(query);
  const links = term
    ? pages.filter((page) => page.label.toLowerCase().includes(term)).slice(0, 6)
    : (catalogue?.divisions ?? []).map((d) => ({ label: d.name, href: d.href }));
  const empty = term !== "" && catalogue !== null && models.length + links.length + sizes.length === 0;

  return (
    <Dialog title="Search Sahil Machines" onClose={onClose}>
      <div className="p-5">
        <SearchInput
          data-autofocus
          label="Search website"
          placeholder="Model, industry, service or resource"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            // Enter opens the search page with every result.
            if (event.key !== "Enter" || !term) return;
            router.push(`${routes.search}?q=${encodeURIComponent(query.trim())}`);
            onClose();
          }}
          className="mb-3"
        />
        {sizes.length > 0 && <SizeResults options={sizes} onSelect={onClose} />}
        <ModelResults results={models} onSelect={onClose} />
        <ul className="divide-y divide-line">
          {links.map((link) => (
            <li key={link.href + link.label}>
              <Link href={link.href} onClick={onClose} className={row}>
                {link.label}
                <Icon name="chevronRight" className="size-4 text-brand" />
              </Link>
            </li>
          ))}
        </ul>
        {term && !catalogue && (
          <p role="status" className="p-3 text-body">
            Loading machines…
          </p>
        )}
        {empty && (
          <p role="status" className="p-3 text-body">
            No results for “{query}”.
          </p>
        )}
      </div>
    </Dialog>
  );
}
