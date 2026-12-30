"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { company } from "@/data/company";
import { navSections } from "@/data/navigation";
import { useCatalogue } from "@/hooks/use-catalogue";
import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";
import { MenuHeader } from "./menu-header";

const extras: NavLink[] = [
  { label: "Site map", href: routes.siteMap },
  { label: "Sahil CNC app", href: routes.app },
  { label: "Partner With Us", href: routes.partners },
  { label: "Financing", href: routes.financing },
  { label: "Global Markets", href: routes.globalMarkets },
  { label: "Contact", href: routes.contact },
  { label: "Guided assistance", href: routes.assistant },
];

interface Level {
  title: string;
  overview: NavLink;
  groups: { title?: string; links: NavLink[] }[];
}

/** Phone and tablet menu: one list, then one level down. */
export function MobileMenu({ onClose }: { onClose: () => void }) {
  const [current, setCurrent] = useState<string | null>(null);
  const catalogue = useCatalogue();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const levels: Level[] = [
    {
      title: "Products",
      overview: { label: "All products", href: routes.products },
      groups: [
        ...(catalogue?.divisions ?? []).map((division) => ({
          title: division.name,
          links: [
            { label: `All ${division.name}`, href: division.href },
            ...catalogue!.categories
              .filter((c) => c.divisionId === division.id)
              .map((c) => ({ label: c.name, href: c.href })),
          ],
        })),
        {
          title: "More",
          links: [
            { label: "Automation & Accessories", href: routes.accessories },
            { label: "Machine Selector", href: routes.machineSelector },
          ],
        },
      ],
    },
    ...navSections.map((section) => ({
      title: section.title,
      overview: { label: section.overview, href: section.href },
      groups: section.groups,
    })),
  ];
  const level = levels.find((item) => item.title === current);

  return (
    <div className="wrap pb-6">
      <MenuHeader onClose={onClose}>
        {level ? (
          <button type="button" onClick={() => setCurrent(null)} className="flex min-h-11 items-center gap-2 font-bold">
            <Icon name="chevronLeft" /> Main menu
          </button>
        ) : (
          <p className="text-xl tracking-tight">Explore Sahil</p>
        )}
      </MenuHeader>

      {level ? (
        <div>
          <Link href={level.overview.href} onClick={onClose} className="block py-4 text-lg font-bold text-brand-dark">
            {level.overview.label}
          </Link>
          {level.groups.map((group) => (
            <div key={group.title} className="border-t border-line py-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.06em] text-brand-dark">{group.title}</h3>
              {group.links.map((link) => (
                <Link key={link.label} href={link.href} onClick={onClose} className="flex min-h-11 items-center">
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <>
          {levels.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setCurrent(item.title)}
              className="flex min-h-[52px] w-full items-center justify-between border-b border-line font-bold"
            >
              {item.title}
              <Icon name="chevronRight" className="size-4" />
            </button>
          ))}
          <div className="grid grid-cols-2 gap-x-4 py-4">
            {extras.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={onClose}
                className="flex min-h-11 items-center text-[0.93rem]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex justify-between border-t border-line pt-4 font-bold text-brand-dark">
            <a href={company.phone.href}>{company.phone.label}</a>
            <a href={company.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </>
      )}
    </div>
  );
}
