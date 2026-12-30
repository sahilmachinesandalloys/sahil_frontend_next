import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

/** Cards with a photo, a title and a short text. */
export function PhotoCards({ cards }: { cards: { title: string; text: string; href: string; image: string }[] }) {
  return (
    <RevealGroup className="grid gap-3.5 md:grid-cols-3 md:gap-8">
      {cards.map((card) => (
        <RevealItem key={card.title} from="tilt">
          <Link
            href={card.href}
            className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card"
          >
            <span className="relative block aspect-[1.7] overflow-hidden">
              <Image
                src={card.image}
                alt=""
                fill
                sizes="(min-width: 768px) 30vw, 90vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <span className="block border-t border-[#edf1f3] p-[18px] md:p-6">
              <h3 className="text-[1.14rem] font-bold leading-[1.22] tracking-[-0.031em] group-hover:text-brand-dark md:text-[clamp(1.14rem,1.33vw,1.46rem)]">
                {card.title}
              </h3>
              <span className="mt-[9px] block leading-[1.61] text-[#555958]">{card.text}</span>
              <span className="mt-2.5 block py-1.5 text-[0.9rem] font-bold leading-[1.32] tracking-[-0.015em] text-brand-dark md:text-[0.96rem]">
                Explore
              </span>
            </span>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
