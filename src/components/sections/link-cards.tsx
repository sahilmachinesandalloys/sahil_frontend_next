import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";

const columns = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

interface LinkCardsProps {
  cards: (NavLink & { text: string })[];
  columns?: keyof typeof columns;
}

/** Plain white cards with a title and one line of text. */
export function LinkCards({ cards, columns: count = 3 }: LinkCardsProps) {
  return (
    <RevealGroup className={cn("grid gap-3.5", columns[count])}>
      {cards.map(({ label, href, text }) => (
        <RevealItem key={href} from="tilt">
          <Link
            href={href}
            className="group block h-full rounded-card border border-[#d7dcdb] bg-white px-4 pb-[26px] pt-4 transition duration-300 hover:border-brand hover:shadow-card"
          >
            <h3 className="text-balance text-[19px] font-bold leading-[1.23] tracking-[-0.025em] group-hover:text-brand-dark md:text-[clamp(19px,1.53vw,27px)]">
              {label}
            </h3>
            <p className="mt-2.5 text-pretty text-[15px] leading-[1.6] text-[#405467]">{text}</p>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
