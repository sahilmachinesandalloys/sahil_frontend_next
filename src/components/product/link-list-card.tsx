import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/icon";
import type { NavLink } from "@/types/navigation";

/** Titled box with a short list of links. */
export function LinkListCard({
  title,
  icon,
  allHref,
  links,
}: {
  title: string;
  icon: IconName;
  allHref: string;
  links: NavLink[];
}) {
  return (
    <div className="h-full overflow-hidden rounded-card border border-line bg-white">
      <div className="flex h-[51px] items-center gap-3 bg-sand px-[15px]">
        <Icon name={icon} className="size-[22px] text-[#a52e13]" />
        <h3 className="text-[1.1rem] font-bold tracking-[-0.031em]">{title}</h3>
        <Link href={allHref} className="ml-auto text-[0.84rem] font-bold text-brand-dark hover:underline">
          View all
        </Link>
      </div>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="flex min-h-11 items-center justify-between border-t border-[#dedfdd] px-[15px] text-[0.93rem] hover:bg-mist hover:text-brand-dark focus-visible:-outline-offset-2"
            >
              {link.label} <Icon name="chevronRight" className="size-[17px] text-[#a52e13]" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
