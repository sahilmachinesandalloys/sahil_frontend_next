import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";

/** Row of links to the parts of an area, two per row on phones. */
export function AreaNav({ label, links }: { label: string; links: NavLink[] }) {
  return (
    <nav aria-label={label} className="wrap">
      <ul
        className={cn(
          "grid grid-cols-2 border-r border-[#d7dbdb]",
          links.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4",
        )}
      >
        {links.map((link) => (
          <li key={link.href} className="border-b border-l border-[#d7dbdb]">
            <Link
              href={link.href}
              className="group flex h-full min-h-14 items-center justify-between gap-2.5 p-2.5 text-[15.28px] font-bold leading-[1.38] tracking-[-0.018em] transition-colors hover:text-brand-dark md:min-h-[65px] md:px-6"
            >
              {link.label}
              <Icon
                name="chevronRight"
                className="size-4 shrink-0 text-brand transition-transform group-hover:translate-x-1"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
