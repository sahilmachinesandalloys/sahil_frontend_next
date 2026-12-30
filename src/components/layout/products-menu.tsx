"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { useCatalogue } from "@/hooks/use-catalogue";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";
import { MenuHeader } from "./menu-header";

const shortcuts: NavLink[] = [
  { label: "Machine Selector", href: routes.machineSelector },
  { label: "Compare Machines", href: routes.compare },
  { label: "Catalogues & Brochures", href: routes.catalogues },
  { label: "Automation & Accessories", href: routes.accessories },
  { label: "Engineering Enquiry", href: routes.engineeringEnquiry },
];

const columnTitle = "mb-2.5 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-body";
const option = (active: boolean) =>
  cn(
    "block w-full border-l-[3px] px-2 py-2 text-left text-sm leading-snug hover:text-brand",
    active ? "border-brand bg-mist-deep font-bold text-brand-dark" : "border-transparent text-charcoal",
  );

/** Desktop product finder: division → family → model → preview. */
export function ProductsMenu({ onClose }: { onClose: () => void }) {
  const catalogue = useCatalogue();
  const [divisionId, setDivisionId] = useState("d0");
  const [familyId, setFamilyId] = useState<string | null>(null);
  const [modelId, setModelId] = useState<string | null>(null);

  if (!catalogue) return <p className="wrap py-10 text-sm text-body">Loading machines…</p>;

  const division = catalogue.divisions.find((d) => d.id === divisionId)!;
  const categories = catalogue.categories.filter((c) => c.divisionId === divisionId);
  const families = catalogue.families.filter((f) => f.divisionId === divisionId);
  const family = families.find((f) => f.id === familyId) ?? families[0];
  const models = catalogue.models.filter((m) => m.familyId === family.id);
  const model = models.find((m) => m.id === modelId) ?? models[0];

  const pickDivision = (id: string) => {
    setDivisionId(id);
    setFamilyId(null);
    setModelId(null);
  };
  const pickFamily = (id: string) => {
    setFamilyId(id);
    setModelId(null);
  };

  return (
    <>
      <div className="wrap">
        <MenuHeader onClose={onClose}>
          <Link href={routes.products} onClick={onClose} className="text-body hover:text-brand">
            Products
          </Link>
          <span aria-hidden="true" className="text-body">
            /
          </span>
          <Link href={routes.machines} onClick={onClose} className="hover:text-brand">
            Machines
          </Link>
          <Link
            href={routes.machines}
            onClick={onClose}
            className="ml-2 border-l border-line pl-6 text-sm text-brand-dark hover:underline"
          >
            All models
          </Link>
        </MenuHeader>

        <div className="grid h-[min(29rem,60dvh)] grid-cols-[1fr_1.45fr_1.05fr_1.5fr] divide-x divide-line *:overflow-y-auto *:py-5">
          <div className="pr-3">
            <p className={columnTitle}>Machine divisions</p>
            {catalogue.divisions.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                onPointerEnter={() => pickDivision(item.id)}
                onFocus={() => pickDivision(item.id)}
                className={option(item.id === divisionId)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href={routes.accessories}
              onClick={onClose}
              className="mt-3 block border-t border-line px-2 pt-3 text-sm font-bold text-brand-dark hover:underline"
            >
              Automation & Accessories
            </Link>
          </div>

          <div className="px-3">
            <p className={columnTitle}>{division.name}</p>
            {categories.map((category) => (
              <div key={category.id} className="mb-3 border-b border-line pb-3 last:border-0">
                <Link
                  href={category.href}
                  onClick={onClose}
                  className={cn(
                    "block px-2 py-1 text-sm font-bold hover:text-brand",
                    family.categoryId === category.id && "text-brand-dark",
                  )}
                >
                  {category.name}
                </Link>
                {families
                  .filter((item) => item.categoryId === category.id)
                  .map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={onClose}
                      onPointerEnter={() => pickFamily(item.id)}
                      onFocus={() => pickFamily(item.id)}
                      className={option(item.id === family.id)}
                    >
                      {item.name}
                    </Link>
                  ))}
              </div>
            ))}
          </div>

          <div className="px-3">
            <p className={columnTitle}>{family.name}</p>
            {models.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                onPointerEnter={() => setModelId(item.id)}
                onFocus={() => setModelId(item.id)}
                className={cn(option(item.id === model.id), "flex items-center gap-3 border-b border-b-line py-1.5")}
              >
                <Image
                  src={item.image}
                  alt=""
                  width={48}
                  height={36}
                  className="h-9 w-12 rounded-sm object-contain mix-blend-multiply"
                />
                {item.code}
              </Link>
            ))}
          </div>

          <div className="pl-5">
            <span className="relative block aspect-[16/10] max-h-[15rem] w-full overflow-hidden rounded-card bg-sand">
              <Image src={model.image} alt="" fill sizes="330px" className="object-contain p-3 mix-blend-multiply" />
            </span>
            <strong className="mt-3 block text-xl tracking-[-0.03em]">{model.code}</strong>
            <span className="block text-sm text-body">{model.title}</span>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
              <Button href={model.href} onClick={onClose}>
                View product
              </Button>
              <TextLink href={routes.quote}>Request quotation</TextLink>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-line bg-sand">
        <div className="wrap flex flex-wrap justify-between gap-x-6">
          {shortcuts.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={onClose}
              className="py-4 text-[0.82rem] font-bold hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
