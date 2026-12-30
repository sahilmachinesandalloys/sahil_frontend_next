"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { NavSection } from "@/types/navigation";
import { MenuHeader } from "./menu-header";

/** Desktop panel for Industries, Solutions, Company, Resources and CARE. */
export function MegaMenu({ section, onClose }: { section: NavSection; onClose: () => void }) {
  const [feature, setFeature] = useState({ label: section.title, href: section.href, image: section.image });

  return (
    <div className="wrap pb-12">
      <MenuHeader onClose={onClose}>
        <Link href={section.href} onClick={onClose} className="text-body hover:text-brand">
          {section.overview}
        </Link>
      </MenuHeader>
      <div className="grid grid-cols-[1fr_minmax(12rem,18rem)] gap-10 pt-7">
        <div className="columns-3 gap-6">
          {section.groups.map((group) => (
            <div key={group.title} className="mb-6 break-inside-avoid">
              <h3 className="mb-1.5 text-[0.8rem] font-bold uppercase tracking-[0.05em] text-brand-dark">
                {group.title}
              </h3>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      onPointerEnter={() => setFeature(link)}
                      onFocus={() => setFeature(link)}
                      className="block py-[0.41rem] text-[0.92rem] leading-snug text-charcoal hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href={feature.href} onClick={onClose} className="group">
          <span className="relative block aspect-[7/5] overflow-hidden rounded-card bg-mist">
            <Image src={feature.image} alt="" fill sizes="290px" className="object-cover" />
          </span>
          <strong className="mt-4 block text-[1.08rem] group-hover:text-brand">{feature.label}</strong>
        </Link>
      </div>
    </div>
  );
}
