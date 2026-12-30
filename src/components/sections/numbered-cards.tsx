import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";

export interface NumberedCard {
  /** Shown above the title, e.g. "01". */
  number: string;
  title: string;
  text: string;
  href: string;
  image: string;
}

/** Cards with a low photo, a number, a title and a short text. Two or three in a row. */
export function NumberedCards({ cards }: { cards: NumberedCard[] }) {
  const two = cards.length === 2;

  return (
    <RevealGroup className={cn("grid gap-3.5", two ? "md:grid-cols-2" : "md:grid-cols-3")}>
      {cards.map(({ number, title, text, href, image }) => (
        <RevealItem key={href} from="tilt">
          <Link
            href={href}
            className="group block h-full overflow-hidden rounded-card border border-[#d7dcdb] bg-white transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card"
          >
            <span className="relative block h-[185px] overflow-hidden bg-[#f0f5f7] md:h-[clamp(150px,11.57vw,204px)]">
              <Image
                src={image}
                alt=""
                fill
                sizes={two ? "(min-width: 768px) 46vw, 92vw" : "(min-width: 768px) 31vw, 92vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <span className="block p-4">
              <Eyebrow className="mb-3">{number}</Eyebrow>
              <h3 className="text-balance text-[19px] font-bold leading-[1.23] tracking-[-0.025em] group-hover:text-brand-dark md:text-[clamp(19px,1.53vw,27px)]">
                {title}
              </h3>
              <span className="mt-2.5 block text-pretty text-[15px] leading-[1.6] text-[#405467]">{text}</span>
            </span>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
