import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";

/** Two or three dark link boxes beside the text of a photo banner. */
export function HeroLinks({ links }: { links: NavLink[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2">
      {links.map(({ label, href }) => (
        <li key={label} className={cn(links.length % 2 === 1 && "last:col-span-2")}>
          <Link
            href={href}
            className="group flex min-h-[45px] items-center justify-between rounded-md border border-white/40 bg-[#082336dd] px-2.5 text-sm font-bold transition-colors hover:border-white hover:bg-white hover:text-ink md:min-h-[53px] md:px-4 md:text-[15px]"
          >
            {label}
            <Icon name="arrowRight" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
