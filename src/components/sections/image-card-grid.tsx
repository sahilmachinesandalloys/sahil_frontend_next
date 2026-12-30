import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import Image from "next/image";
import Link from "next/link";

/** Photo tiles with the title over the image. */
export function ImageCardGrid({ cards }: { cards: { title: string; href: string; image: string }[] }) {
  return (
    <RevealGroup className="grid gap-3 sm:grid-cols-3 md:gap-8">
      {cards.map((card) => (
        <RevealItem key={card.title} from="unfold">
          <Link
            href={card.href}
            className="group relative block aspect-[2/1] overflow-hidden rounded-card bg-charcoal sm:aspect-[1.65]"
          >
            <Image
              src={card.image}
              alt=""
              fill
              sizes="(min-width: 640px) 30vw, 90vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-b from-transparent from-30% to-[#071827]/90"
            />
            <h3 className="absolute inset-x-4 bottom-4 text-panel font-bold text-white md:inset-x-6 md:bottom-6">
              {card.title}
            </h3>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
