import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";

/** Links with an orange edge, for a banner without a photo. White, or `pale` blue on a white banner. */
export function JumpList({ links, pale }: { links: NavLink[]; pale?: boolean }) {
  return (
    <ul className="flex flex-col justify-center gap-1 md:min-h-[clamp(220px,18.5vw,326px)] md:gap-2">
      {links.map(({ label, href }) => (
        <li key={href}>
          <Link
            href={href}
            className={cn(
              "group flex min-h-11 items-center justify-between gap-2.5 rounded-sm border-l-4 border-[#d74410] px-3 py-2 text-sm font-bold leading-[1.28] tracking-[-0.014em] text-ink transition hover:bg-[#fff3ee] hover:text-brand-dark md:min-h-10",
              pale ? "bg-[#eaf3f6]" : "bg-white",
            )}
          >
            {label}
            <Icon name="arrowRight" className="size-[18px] transition-transform group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
