import Link from "next/link";
import type { NavLink } from "@/types/navigation";
import { Icon } from "./icon";

/** White boxes with a link and an arrow, one under the other. */
export function ArrowLinks({ links }: { links: NavLink[] }) {
  return (
    <ul className="grid gap-[7px]">
      {links.map(({ label, href }) => (
        <li key={label}>
          <Link
            href={href}
            className="group flex min-h-[51px] items-center justify-between gap-3 rounded-sm border border-[#cfdee6] bg-white px-4 py-3 font-bold leading-[1.4] tracking-[-0.016em] text-[#133247] transition hover:border-brand hover:text-brand-dark"
          >
            {label}
            <Icon
              name="arrowUpRight"
              className="size-3.5 shrink-0 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
