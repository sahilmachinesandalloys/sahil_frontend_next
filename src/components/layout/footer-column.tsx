"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";

/** Always open on desktop, collapsible on phones. */
export function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <div className="border-b border-white/20 md:border-0">
      <h3 className="text-[1.06rem] font-bold tracking-tight">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen(!open)}
          className="flex min-h-[72px] w-full items-center justify-between md:hidden"
        >
          {title}
          <Icon name="plus" className={cn("size-4 text-brand-bright transition-transform", open && "rotate-45")} />
        </button>
        <span className="mb-3 hidden md:block">{title}</span>
      </h3>
      <ul id={listId} className={cn("pb-4 text-sm md:block md:pb-0", !open && "hidden")}>
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="block py-2 text-[#d2e1eb] hover:text-white hover:underline md:py-[3px] md:leading-[1.4]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
