import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { divisionLook } from "@/data/products";
import { cn } from "@/lib/cn";
import { catalogue, getCopy } from "@/lib/catalogue";

/** The machine divisions, each with a photo and its name. `detailed` adds what each one is used for. */
export function DivisionCards({ detailed }: { detailed?: boolean }) {
  return (
    <RevealGroup className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {catalogue.divisions.map((division) => (
        <RevealItem key={division.id} from="tilt">
          <Link
            href={division.href}
            className="group block overflow-hidden rounded-card border border-[#d7dcdb] bg-white transition duration-300 hover:border-brand hover:shadow-card"
          >
            <span
              className={cn(
                "relative block",
                detailed
                  ? "h-[119px] md:h-[clamp(119px,10vw,176px)]"
                  : "h-[185px] bg-[linear-gradient(#f6f8f8,#eef2f3)] md:h-[clamp(150px,11.57vw,204px)]",
              )}
            >
              <Image
                src={divisionLook[division.id].photo}
                alt=""
                fill
                sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 92vw"
                className={cn(
                  "object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105",
                  detailed ? "p-[7px]" : "p-[17px] md:p-[clamp(12px,1.33vw,23.4px)]",
                )}
              />
            </span>
            {detailed ? (
              <span className="block border-t border-[#edf1f3] px-[15px] py-[13px]">
                <h3 className="text-lg font-bold leading-[1.23] tracking-[-0.031em] group-hover:text-brand-dark">
                  {division.name}
                </h3>
                <span className="mt-[7px] block leading-[1.61] text-[#555958]">{getCopy(division.id).use}</span>
                <span className="mb-1.5 mt-[21px] block text-[0.9rem] font-bold leading-[1.32] tracking-[-0.015em] text-brand-dark md:text-[0.96rem]">
                  Explore division
                </span>
              </span>
            ) : (
              <h3 className="p-4 text-[19px] font-bold leading-[1.23] tracking-[-0.025em] group-hover:text-brand-dark md:text-[clamp(19px,1.53vw,27px)]">
                {division.name}
              </h3>
            )}
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
