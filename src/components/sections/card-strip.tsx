import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

interface CardStripProps {
  items: { title: string; text: string; href: string; image: string }[];
}

/** One row of white cards. It scrolls sideways when the cards do not fit. */
export function CardStrip({ items }: CardStripProps) {
  return (
    <div className="scrollbar-none -mt-1.5 snap-x overflow-x-auto pb-2.5 pt-1.5">
      <RevealGroup className="flex gap-3">
        {items.map((item) => (
          <RevealItem
            key={item.href}
            from="tilt"
            className="w-[61%] shrink-0 snap-start sm:w-[calc((100%-24px)/3)] lg:w-[calc((100%-36px)/4)]"
          >
            <Link
              href={item.href}
              className="group flex h-full flex-col gap-2.5 rounded-card border border-[#cedde2] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card"
            >
              <span className="relative block h-[115px]">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, 60vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <strong className="leading-[1.34] group-hover:text-brand-dark">{item.title}</strong>
              <span className="text-sm leading-normal text-body">{item.text}</span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
