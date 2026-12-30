import Image from "next/image";
import Link from "next/link";
import { getModel } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import type { RelatedMachine } from "@/types/article";

/** Machine photo with its name below. */
export function MachineCard({ machine, className }: { machine: RelatedMachine; className?: string }) {
  const model = getModel(machine.id);

  return (
    <Link
      href={model.href}
      className={cn(
        "group block overflow-hidden rounded-card border border-[#d7dbdb] bg-white transition hover:-translate-y-0.5 hover:shadow-card",
        className,
      )}
    >
      <span className="relative m-[18px] block h-[149px] md:m-5 lg:h-[163px]">
        <Image
          src={model.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, 90vw"
          className="object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <strong className="block text-balance bg-sand p-4 text-[18.4px] leading-[1.23] tracking-[-0.023em] group-hover:text-brand-dark">
        {machine.name ?? `${model.code} ${model.title}`}
      </strong>
    </Link>
  );
}
