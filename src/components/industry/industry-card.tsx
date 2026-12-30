import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { IndustryCardData } from "@/lib/industries";

/** Photo card of one industry. `number` is its place in the full list. */
export function IndustryCard({ industry, number }: { industry: IndustryCardData; number: number }) {
  return (
    <Link
      href={industry.href}
      className="group relative flex h-56 flex-col justify-between overflow-hidden rounded-card bg-[#1c2022] p-4 text-white md:h-[clamp(240px,19.3vw,340px)] md:p-6"
    >
      <Image
        src={industry.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 95vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgb(20_24_27/0.8),rgb(20_24_27/0.35)_29%,rgb(20_24_27/0.8)_67%,rgb(20_24_27/0.98))]"
      />
      <span className="relative text-[10px] font-bold uppercase leading-normal tracking-[0.07em] md:text-[11px]">
        {String(number).padStart(2, "0")} &nbsp; / &nbsp; {industry.group}
      </span>
      <span className="relative flex items-end justify-between gap-2">
        <span>
          <strong className="mb-2.5 block text-balance text-[1.28rem] leading-[1.16] tracking-[-0.025em] md:text-[clamp(1.28rem,1.5vw,1.65rem)]">
            {industry.name}
          </strong>
          <span className="block text-sm leading-normal text-[#f6f6f6]">{industry.parts}</span>
        </span>
        <Icon
          name="chevronRight"
          className="size-[22px] text-[#ff7440] transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
