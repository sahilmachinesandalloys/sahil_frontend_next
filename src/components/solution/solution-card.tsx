import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { Solution } from "@/lib/solutions";

/** Photo, name and summary of a solution. */
export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <Link
      href={solution.href}
      className="group grid h-full grid-cols-[73px_1fr_22px] items-center gap-3 rounded-card border border-[#d7dcdb] py-[18px] pr-3 transition hover:border-brand/40 hover:bg-white hover:shadow-card md:grid-cols-[clamp(90px,9.25vw,163px)_1fr_22px] md:gap-5 md:py-[22px] md:pr-5"
    >
      <span className="relative h-[94px] overflow-hidden rounded-r-card md:h-[126px]">
        <Image
          src={solution.image}
          alt=""
          fill
          sizes="(min-width: 768px) 170px, 80px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span>
        <strong className="block text-lg leading-[1.15] tracking-[-0.025em] group-hover:text-brand-dark md:text-[clamp(18px,1.31vw,23px)]">
          {solution.name}
        </strong>
        <span className="mt-1.5 block text-[13px] leading-normal text-[#4d5e70] md:text-sm md:leading-normal">
          {solution.summary}
        </span>
      </span>
      <Icon name="chevronRight" className="size-[22px] text-brand transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
