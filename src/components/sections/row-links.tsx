import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";

/** Large text links, one per row, each with an optional line of text. `compact` has lower rows, for two lists side by side. */
export function RowLinks({ links, compact }: { links: (NavLink & { text?: string })[]; compact?: boolean }) {
  return (
    <RevealGroup className="border-t border-[#cedde2]">
      {links.map((link) => (
        <RevealItem key={link.label} from="left">
          <Link
            href={link.href}
            className={cn(
              "group flex items-center justify-between gap-4 border-b border-[#cedde2] font-bold leading-[1.4] tracking-[-0.016em] transition-colors hover:text-brand-dark md:text-xl md:leading-[1.4]",
              compact ? "py-[11px]" : "px-4 py-[18px] hover:bg-white",
            )}
          >
            {link.text ? (
              <span>
                {link.label}
                <small className="mt-1.5 block text-sm font-normal leading-normal tracking-normal text-[#535a5e]">
                  {link.text}
                </small>
              </span>
            ) : (
              link.label
            )}
            {!compact && (
              <Icon
                name="chevronRight"
                className="size-[22px] shrink-0 text-brand transition-transform group-hover:translate-x-1"
              />
            )}
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
