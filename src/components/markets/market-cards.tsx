import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

interface CardProps {
  /** Small line above the title. */
  label: string;
  title: string;
  text?: string;
  href: string;
  image: string;
  /** Shows a machine cut-out whole. */
  whole?: boolean;
}

/** Card with a photo, a small label, a title and a short text. */
export function PictureCard({ label, title, text, href, image, whole }: CardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-[#cedde2] bg-white transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card"
    >
      <span
        className={cn(
          "relative block h-[170px] overflow-hidden bg-[#f0f5f7] md:h-[clamp(150px,11.6vw,204px)]",
          whole && "border-b border-[#e9ece8] bg-white",
        )}
      >
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className={cn(
            "transition-transform duration-500 group-hover:scale-105",
            whole ? "object-contain p-[30px] md:p-[36px]" : "object-cover",
          )}
        />
      </span>
      <span className="relative block p-4 pr-[46px] md:p-6 md:pr-[46px]">
        <span className="mb-3 block text-[11.36px] font-bold uppercase leading-[1.4] tracking-[0.085em] text-[#bd3f17]">
          {label}
        </span>
        <strong className="block text-balance text-[18.4px] leading-[1.18] tracking-[-0.024em] group-hover:text-brand-dark md:text-[clamp(18.4px,1.31vw,23px)]">
          {title}
        </strong>
        {text && <span className="mt-2.5 block text-[15px] leading-[1.48] text-[#535a5e]">{text}</span>}
        <Icon
          name="chevronRight"
          className="absolute right-4 top-4 text-brand transition-transform group-hover:translate-x-1 md:top-6"
        />
      </span>
    </Link>
  );
}

/** Three picture cards in a row. */
export function MarketCards({ cards }: { cards: CardProps[] }) {
  return (
    <RevealGroup className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <RevealItem key={card.href} from="tilt">
          <PictureCard {...card} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
